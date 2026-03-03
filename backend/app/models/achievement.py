from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from db.base import Base


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(String(500), nullable=False)

    emoji = Column(String(10), nullable=True)

    # Relationship
    player_achievements = relationship(
        "PlayerAchievement",
        back_populates="achievement",
        cascade="all, delete"
    )