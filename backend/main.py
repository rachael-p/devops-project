import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from routers import papers

app = FastAPI()

app.include_router(papers.router)

@app.get("/health", summary = "health check")
async def health():
    return {"message" : "App is running properly"}

app.mount("/", StaticFiles(directory=os.path.join("..", "frontend"), html=True), name="frontend")
