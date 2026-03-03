from email.policy import default
from sqlalchemy import Column, String, Integer, ForeignKey
from sqlalchemy.orm import relationship
from db.base import Base


class Player(Base):
    __tablename__ = "players"

    id = Column(
        String(36),
        ForeignKey("users.id"),
        primary_key=True
    )

    username = Column(
        String(36),
        nullable=False
    )

    level = Column(
        Integer,
        default=1,
        nullable=False
    )

    xp = Column(
        Integer,
        default=0,
        nullable=False
    )

    gold = Column(
        Integer,
        default=0,
        nullable=False
    )

    max_health = Column(
        Integer,
        default=100,
        nullable=False
    )

    health = Column(
        Integer,
        default=100,
        nullable=False
    )

    # Relationship back to User
    user = relationship(
        "User",
        back_populates="player"
    )

    player_quests = relationship(
        "PlayerQuest",
        back_populates="player",
        cascade="all, delete"
    )

    dungeon_runs = relationship(
        "PlayerDungeonRun",
        back_populates="player",
        cascade="all, delete"
    )

    workout_logs = relationship(
        "WorkoutLog",
        back_populates="player",
        cascade="all, delete"
    )

    achievements = relationship(
        "PlayerAchievement",
        back_populates="player",
        cascade="all, delete"
    )