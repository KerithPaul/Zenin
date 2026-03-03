import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime
from db.base import Base


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), nullable=True)
    method = Column(String(10))
    endpoint = Column(String(255))
    ip_address = Column(String(100))
    timestamp = Column(DateTime, default=datetime.utcnow)