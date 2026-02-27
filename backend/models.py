from sqlalchemy import Column, Integer, String, Enum as SAEnum
from database import Base
import enum


class StatusEnum(str, enum.Enum):
    to_read = "To Read"
    reading = "Reading"
    completed = "Completed"


class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    author = Column(String, nullable=False)
    status = Column(SAEnum(StatusEnum), default=StatusEnum.to_read, nullable=False)
