import logging

from fastapi import (
    APIRouter,
    File,
    UploadFile,
    HTTPException,
)

from app.services.transcription_service import (
    transcribe_audio,
)


logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/transcription",
    tags=["Transcription"],
)


ALLOWED_TYPES = {
    "audio/mpeg",
    "audio/wav",
    "audio/x-wav",
    "audio/mp4",
    "audio/webm",
}

MAX_FILE_SIZE = 10 * 1024 * 1024


@router.post("")
async def upload_audio(
    file: UploadFile = File(...)
):

    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=415,
            detail="Unsupported audio format"
        )

    audio_bytes = await file.read(
        MAX_FILE_SIZE + 1
    )

    if len(audio_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Audio file exceeds 10 MB"
        )

    try:
        transcript = transcribe_audio(
            audio_bytes,
            file.content_type
        )

        return {
            "filename": file.filename,
            "transcript": transcript
        }

    except Exception:
        logger.exception(
            "Audio transcription failed"
        )

        raise HTTPException(
            status_code=502,
            detail="Audio transcription failed"
        )

    finally:
        await file.close()