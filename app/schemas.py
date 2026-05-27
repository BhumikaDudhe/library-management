from pydantic import BaseModel

class BookCreate(BaseModel):
    title: str
    author: str
    description: str | None = None
    published_year: int | None = None

class BookResponse(BookCreate):
    id: int

    class Config:
        from_attributes = True