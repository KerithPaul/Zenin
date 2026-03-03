from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from core.config import settings


# create engine
engine = create_engine(
    settings.database_url,
    echo=settings.DEBUG,
    pool_pre_ping=True
)


# Create Session Factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Dependency for FastAPI
def get_db():

    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()