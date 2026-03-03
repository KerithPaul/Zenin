import uuid
from datetime import datetime
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime

from sqlalchemy.orm import relationship
from db.base import Base


class PlayerAchievement(Base):
    __tablename__ = "player_achievements"

    id = Column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    player_id = Column(
        String(36),
        ForeignKey("players.id"),
        nullable=False
    )

    achievement_id = Column(
        Integer,
        ForeignKey("achievements.id"),
        nullable=False
    )

    earned_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    # Relationships
    player = relationship(
        "Player",
        back_populates="achievements"
    )

    achievement = relationship(
        "Achievement",
        back_populates="player_achievements"
    )