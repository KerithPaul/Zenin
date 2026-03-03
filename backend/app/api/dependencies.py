from fastapi import Depends, HTTPException, status
from jose import JWTError, jwt
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer

from core.config import settings
from db.session import get_db
from models.user import User
from models.player import Player
from models.blacklisted_token import BlacklistedToken

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def get_current_player(
        token: str = Depends(oauth2_scheme), 
        db: Session = Depends(get_db)
        ):
    
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    blacklisted = db.query(BlacklistedToken).filter(
        BlacklistedToken.token == token
    ).first()

    if blacklisted:
        raise HTTPException(status_code=401, detail="Token revoked")
    
    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )
        user_id:str = payload.get("sub")
        role: str = payload.get("role")

        if user_id is None:
            raise credentials_exception
        
    except JWTError:
        raise credentials_exception
    
    player = db.query(Player).filter(Player.id == user_id).first()


    if not player:
        raise credentials_exception
    
    player.current_role = role

    return player





def require_role(required_role: str):

    def role_checker(player = Depends(get_current_player)):

        if player.current_role != require_role:
            raise HTTPException(status_code=403, detail="Insufficient Permissions")
        return player
    
    return role_checker