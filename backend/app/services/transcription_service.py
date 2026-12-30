import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

MODEL_NAME = os.getenv(
    "GEMINI_MODEL",
    "gemini-3.5-flash-lite"
)


def transcribe_audio(
    audio_bytes: bytes,
    mime_type: str
) -> str:
    """
    Convert audio into text using Gemini.
    """

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise RuntimeError(
            "GEMINI_API_KEY is not configured"
        )

    with genai.Client(api_key=api_key) as client:

        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=[
                "Transcribe this audio accurately. "
                "Return only the spoken words. "
                "Do not summarise or add information.",

                types.Part.from_bytes(
                    data=audio_bytes,
                    mime_type=mime_type
                ),
            ],
        )

    if not response.text:
        raise ValueError(
            "No transcription returned"
        )

    return response.text.strip()