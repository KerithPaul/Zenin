from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from fastapi import status, Request
from datetime import datetime, timedelta
from jose import JWTError, jwt

from db.session import get_db
from models.user import User, refresh_token, refresh_token_expires_at
from models.player import Player
from models.blacklisted_token import BlacklistedToken
from schemas.auth import RegisterRequest, LoginRequest, TokenResponse
from core.security import hash_password, verify_password, create_access_token, create_refresh_token
from core.config import settings
from api.dependencies import oauth2_scheme
from core.limiter import limiter

router = APIRouter(prefix="/api/auth", tags=['Auth'])


@router.post(
        "/register", 
        response_model=TokenResponse,
        summary="Register a new user",
        description="Creates a new user and associated player profile"
        )
def register(data: RegisterRequest, db: Session = Depends(get_db)):

    existing_user = db.query(User).filter(User.email == data.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = User(
        email=data.email,
        hashed_password=hash_password(data.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    new_player = Player(
        id=new_user.id,
        username=data.username
    )

    db.add(new_player)
    db.commit()

    token = create_access_token({"sub": str(new_user.id)})
    return {"access_token": token}



@router.post("/login", response_model=TokenResponse)
@limiter.limit("5/minute")
def login(
    request: Request,
    form_data: OAuth2PasswordRequestForm = Depends(), 
    db: Session = Depends(get_db)
    ):

    user = db.query(User).filter(User.email == form_data.username).first()

    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, 
            detail="Invalid credentials"
            )
    
    access_token = create_access_token({"sub": str(user.id), "role": user.role})
    refresh_token = create_refresh_token({"sub": user.id})

    user.refresh_token = refresh_token
    user.refresh_token_expires_at = datetime.utcnow() + timedelta(days=7)
    db.commit()

    return {
        "access_token": access_token,
        "refresh_token": refresh_token
        }




@router.post("/refresh")
def refresh_token(refresh_token: str, db: Session = Depends(get_db)):

    try:
        payload = jwt.decode(
            refresh_token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )

        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401)

        user_id = payload.get("sub")

    except JWTError:
        raise HTTPException(status_code=401)

    user = db.query(User).filter(User.id == user_id).first()

    if not user or user.refresh_token != refresh_token:
        raise HTTPException(status_code=401)

    new_access_token = create_access_token({"sub": user.id, "role": user.role})

    return {"access_token": new_access_token}




@router.post("/logout")
def logout(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    db.add(BlacklistedToken(token=token))
    db.commit()

    return {"message": "Logged out"}