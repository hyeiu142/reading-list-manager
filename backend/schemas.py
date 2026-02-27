from pydantic import BaseModel
from models import StatusEnum


class BookBase(BaseModel):
    title: str
    author: str
    status: StatusEnum = StatusEnum.to_read


class BookCreate(BookBase):
    pass


class BookStatusUpdate(BaseModel):
    status: StatusEnum


class BookResponse(BookBase):
    id: int

    class Config:
        from_attributes = True
