import uuid
from datetime import datetime
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from db.base import Base
from models.enums import QuestStatus


class PlayerQuest(Base):
    __tablename__ = "player_quests"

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

    quest_id = Column(
        Integer,
        ForeignKey("quests.id"),
        nullable=False
    )

    progress = Column(
        Integer,
        default=0,
        nullable=False
    )

    status = Column(
        Enum(QuestStatus),
        default=QuestStatus.available,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    #Relationships
    player = relationship(
        "Player",
        back_populates="player_quests"
    )


    quest = relationship(
        "Quest",
        back_populates="player_quests"
    )