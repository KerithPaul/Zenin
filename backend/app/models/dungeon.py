from sqlalchemy import Column, Integer, String, Enum
from sqlalchemy.orm import relationship

from db.base import Base
from models.enums import DungeonDifficulty


class Dungeon(Base):
    __tablename__ = "dungeons"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(String(500), nullable=False)

    difficulty = Column(
        Enum(DungeonDifficulty),
        nullable=False
    )

    duration_minutes = Column(
        Integer,
        nullable=False
    )

    reward_gold = Column(
        Integer,
        default=0,
        nullable=False
    )

    participation_count = Column(
        Integer,
        default=0,
        nullable=False
    )

    # Relationship
    player_runs = relationship(
        "PlayerDungeonRun",
        back_populates="dungeon",
        cascade="all, delete"
    )