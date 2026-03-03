import uuid
from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from db.base import Base


class WorkoutLog(Base):
    __tablename__ = "workout_logs"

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

    type = Column(
        String(50),
        nullable=False
    )

    duration_minutes = Column(
        Integer,
        nullable=False
    )

    calories_burned = Column(
        Integer,
        nullable=False
    )

    is_personal_record = Column(
        Boolean,
        default=False,
        nullable=False
    )

    date = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    #Relationship
    player = relationship(
        "Player",
        back_populates="workout_logs"
    )
