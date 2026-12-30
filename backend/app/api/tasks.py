from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.schemas.task import (
    TaskCreate,
    TaskRead,
    TaskUpdate,
)

from app.services.task_service import (
    create_task,
    get_all_tasks,
    get_task,
    update_task,
    delete_task,
)


router = APIRouter(
    prefix="/api/tasks",
    tags=["Tasks"],
)


@router.post(
    "",
    response_model=TaskRead,
    status_code=status.HTTP_201_CREATED,
)
def create_new_task(
    task: TaskCreate,
    db: Session = Depends(get_db),
):

    result = create_task(db, task)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Parent note not found",
        )

    return result


@router.get(
    "",
    response_model=list[TaskRead],
)
def list_tasks(
    db: Session = Depends(get_db),
):

    return get_all_tasks(db)


@router.get(
    "/{task_id}",
    response_model=TaskRead,
)
def retrieve_task(
    task_id: str,
    db: Session = Depends(get_db),
):

    task = get_task(db, task_id)

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return task


@router.patch(
    "/{task_id}",
    response_model=TaskRead,
)
def modify_task(
    task_id: str,
    task_data: TaskUpdate,
    db: Session = Depends(get_db),
):

    task = update_task(
        db,
        task_id,
        task_data,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return task


@router.delete(
    "/{task_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def remove_task(
    task_id: str,
    db: Session = Depends(get_db),
):

    deleted = delete_task(db, task_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return None