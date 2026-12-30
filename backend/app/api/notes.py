import logging

from fastapi import APIRouter, HTTPException

from google.genai import errors

from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.schemas.note import (
    NoteCreate,
    NoteRead
)

from app.services.note_service import (
    create_note,
    get_all_notes
)

from app.schemas.note import (
    NoteRequest,
    NoteResponse,
)

from app.services.ai_service import (
    analyze_notes_with_ai,
)

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/notes",
    tags=["Notes"],
)


@router.post(
    "/analyze",
    response_model=NoteResponse,
)
def analyze_notes(note: NoteRequest):

    try:
        return analyze_notes_with_ai(note.text)

    except errors.ServerError as error:

        logger.warning("Gemini server error: %s", error.code)

        raise HTTPException(
            status_code=503,
            detail=(
                "AI service temporarily unavailable. " "Please retry your request."
            ),
        ) from error

    except errors.ClientError as error:

        logger.error(
            "Gemini API error: status=%s, message=%s",
            error.code,
            error.message
        )

        if error.code == 429:
            raise HTTPException(
                status_code=429, detail="AI request limit reached."
            ) from error

        raise HTTPException(
            status_code=502, detail="AI provider rejected the request."
        ) from error

    except Exception as error:

        logger.exception("Unexpected notes analysis error")

        raise HTTPException(
            status_code=500, detail="An unexpected error occurred."
        ) from error

@router.post(
    "",
    response_model=NoteRead,
    status_code=201
)
def save_note(
    note: NoteCreate,
    db: Session = Depends(get_db)
):

    return create_note(
        db=db,
        note_data=note
    )


@router.get(
    "",
    response_model=list[NoteRead]
)
def list_notes(
    db: Session = Depends(get_db)
):

    return get_all_notes(db)