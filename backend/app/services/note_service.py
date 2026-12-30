from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.note import Note
from app.schemas.note import NoteCreate


def create_note(
    db: Session,
    note_data: NoteCreate
) -> Note:

    note = Note(
        original_text=note_data.original_text,
        summary=note_data.summary
    )

    db.add(note)

    db.commit()

    db.refresh(note)

    return note


def get_all_notes(db: Session) -> list[Note]:

    statement = (
        select(Note)
        .order_by(Note.created_at.desc())
    )

    return list(
        db.scalars(statement).all()
    )