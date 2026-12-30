from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.note import Note
from app.models.task import Task

from app.schemas.task import (
    TaskCreate,
    TaskUpdate,
)


def create_task(
    db: Session,
    task_data: TaskCreate
) -> Task | None:

    # Check whether the parent note exists
    note = db.get(Note, task_data.note_id)

    if note is None:
        return None

    task = Task(
        note_id=task_data.note_id,
        title=task_data.title,
        owner=task_data.owner,
        due_date=task_data.due_date,
        priority=task_data.priority,
    )

    db.add(task)
    db.commit()
    db.refresh(task)

    return task


def get_all_tasks(
    db: Session
) -> list[Task]:

    statement = (
        select(Task)
        .order_by(Task.created_at.desc())
    )

    return list(db.scalars(statement).all())


def get_task(
    db: Session,
    task_id: str
) -> Task | None:

    return db.get(Task, task_id)


def update_task(
    db: Session,
    task_id: str,
    task_data: TaskUpdate
) -> Task | None:

    task = db.get(Task, task_id)

    if task is None:
        return None

    update_data = task_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(task, field, value)

    db.commit()
    db.refresh(task)

    return task


def delete_task(
    db: Session,
    task_id: str
) -> bool:

    task = db.get(Task, task_id)

    if task is None:
        return False

    db.delete(task)
    db.commit()

    return True