from fastapi import FastAPI
from app.database.connection import engine
from app.database.base import Base
from fastapi.middleware.cors import CORSMiddleware
from app.api.tasks import router as tasks_router

import app.models
from app.api.notes import router as notes_router
from app.api.transcription import router as transcription_router

app = FastAPI(
    title="SmartFlow AI",
    description="AI-powered personal productivity assistant",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type"],
)

Base.metadata.create_all(bind=engine)

# Register the notes router
app.include_router(notes_router)
app.include_router(tasks_router)
app.include_router(transcription_router)

@app.get("/")
def root():
    return {
        "message": "Welcome to SmartFlow AI",
        "status": "running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "application": "SmartFlow AI"
    }
