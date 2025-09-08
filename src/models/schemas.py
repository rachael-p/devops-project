from pydantic import BaseModel, HttpUrl
from typing import List, Optional
from datetime import date

class Paper(BaseModel):
    title: str
    authors: List[str] = []
    published: Optional[date] = None
    abstract: Optional[str] = None
    doi: Optional[str] = None
    url: Optional[HttpUrl] = None

class SearchResponse(BaseModel):
    query: str
    count: int
    items: List[Paper]