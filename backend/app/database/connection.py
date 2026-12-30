from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


# Locate the backend directory
BASE_DIR = Path(__file__).resolve().parents[3]

# SQLite database location
DATABASE_URL = f"sqlite:///{BASE_DIR / 'smartflow.db'}"


engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


def get_db():
    """
    Create a database session for each request.
    Close it when the request finishes.
    """

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()