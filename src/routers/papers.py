from fastapi import APIRouter, Query, HTTPException
from services.papers import search_arxiv
from models.schemas import SearchResponse, Paper
from typing import List

router = APIRouter(
    prefix="/papers",
    tags=["papers"],
)

@router.get("/search", response_model=SearchResponse, summary="search for papers")
async def search_papers(
    q : str = Query(..., min_length=2, description="search query"),
    limit: int = Query(5, ge=1, description="number of results to get"),
):
    try:
        items: List[Paper] = await search_arxiv(q, limit)
        return SearchResponse(query=q, count=len(items), items=items)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"API error:{e}")