from fastapi import FastAPI
from routers import papers

app = FastAPI()

app.include_router(papers.router)

@app.get("/", summary = "health check")
async def root():
    return {"message" : "App is running properly"}