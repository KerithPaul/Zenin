import uuid
from sqlalchemy import Column, String, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from db.base import Base

refresh_token = Column(String(512), nullable=True)
refresh_token_expires_at = Column(DateTime, nullable=True)

role = Column(String(20), default="player", nullable=False)


class User(Base):
    __tablename__ = "users"

    id = Column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )

    email = Column(
        String(255),
        unique=True,
        nullable=False,
        index=True
    )

    hashed_password = Column(
        String(255),
        nullable=False
    )

    # One-to-One Relationship with Player
    player = relationship(
        "Player",
        back_populates="user",
        uselist=False,
        cascade="all, delete"
    )