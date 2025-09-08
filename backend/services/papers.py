import arxiv
from typing import List
from models.schemas import Paper

async def search_arxiv(q: str, lim: int) -> List[Paper]:
    client = arxiv.Client()
    search = arxiv.Search(
        query = q,
        max_results = lim,
    )
    results = client.results(search)
    papers = []
    for r in results:
        papers.append(Paper(
            title=r.title,
            authors=[a.name for a in r.authors],
            published=r.published.date(),
            abstract=r.summary.replace("\n", " "),
            doi=r.doi,
            url=r.pdf_url,
        ))
    return papers