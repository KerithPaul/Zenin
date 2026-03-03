from sqlalchemy import Column, Integer, String, Enum, DateTime
from datetime import datetime
from db.base import Base
import uuid

class BlacklistedToken(Base):
    __tablename__ = "blacklisted_tokens"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    token = Column(String(512), nullable=False)
    blacklisted_at = Column(DateTime, default=datetime.utcnow)