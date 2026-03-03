from email.policy import default
from sqlalchemy import Column, Integer, String, Enum
from sqlalchemy.orm import relationship
from db.base import Base
from models.enums import QuestDifficulty, QuestType


class Quest(Base):
    __tablename__ = "quests"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(String(500), nullable=False)

    difficulty = Column(
        Enum(QuestDifficulty),
        nullable=False
    )

    reward_gold = Column(
        Integer,
        default = 0,
        nullable=False
    )

    reward_xp = Column(
        Integer,
        default=0,
        nullable=False
    )

    max_progress = Column(
        Integer,
        nullable=False
    )

    type = Column(
        Enum(QuestType),
        nullable=False
    )

    #Relationship
    player_quests = relationship(
        "PlayerQuest",
        back_populates = "quest",
        cascade = "all, delete"
    )