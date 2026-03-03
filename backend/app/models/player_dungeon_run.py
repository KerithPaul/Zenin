import uuid
from datetime import datetime
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from db.base import Base
from models.enums import DungeonStatus


class PlayerDungeonRun(Base):
    __tablename__ = "player_dungeon_runs"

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

    dungeon_id = Column(
        Integer,
        ForeignKey("dungeons.id"),
        nullable=False
    )

    status = Column(
        Enum(DungeonStatus),
        default=DungeonStatus.entered,
        nullable=False
    )

    started_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    completed_at = Column(
        DateTime,
        nullable=True
    )

    # Relationships
    player = relationship(
        "Player",
        back_populates="dungeon_runs"
    )

    dungeon = relationship(
        "Dungeon",
        back_populates="player_runs"
    )