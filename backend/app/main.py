from fastapi import FastAPI
from sqlalchemy import text

from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from fastapi.responses import JSONResponse

from db.session import engine
from core.config import settings
from db.base import Base
from api import auth, players
from api import quests, dungeons, achievements

from db.session import SessionLocal
from models.audit_log import AuditLog
from jose import jwt
from core.config import settings

import os
from dotenv import load_dotenv
load_dotenv()

import uvicorn

app = FastAPI(
    title=settings.APP_NAME,
    description="Gamified Fitness Backend with Quests, Dungeons, Workouts, Achievements and AI Integration",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
    )

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter


@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request, exc):
    return JSONResponse(
        status_code=429,
        content={"detail": "Rate limit exceeded"}
    )
    


@app.middleware("http")
async def audit_middleware(request, call_next):

    response = await call_next(request)

    if request.url.path.startswith("/api"):

        db = SessionLocal()

        token = request.headers.get("Authorization")
        user_id = None

        if token and token.startswith("Bearer "):
            token = token.split(" ")[1]

            try:
                payload = jwt.decode(
                    token,
                    settings.SECRET_KEY,
                    algorithms=[settings.ALGORITHM]
                )
                user_id = payload.get("sub")
            except:
                pass

        db.add(AuditLog(
            user_id=user_id,
            method=request.method,
            endpoint=request.url.path,
            ip_address=request.client.host
        ))

        db.commit()
        db.close()

    return response




@app.get("/")
def read_root():
    return {
        "app_name": settings.APP_NAME,
        "environment": settings.ENVIRONMENT,
        "database_url": settings.database_url
    }


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

port = os.getenv("PORT")

app.include_router(auth.router)
app.include_router(players.router)

app.include_router(quests.router)
app.include_router(dungeons.router)
app.include_router(achievements.router)


if __name__ == "__main__":
    port = int(os.getenv("PORT"))
    uvicorn.run(app, port=port)