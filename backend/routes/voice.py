from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, Header, Query
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional
from services import voice_service
import io

router = APIRouter(prefix="/voice", tags=["voice"])


class TranscribeResponse(BaseModel):
    text: str


@router.post("/transcribe", response_model=TranscribeResponse)
async def transcribe_audio(
    audio: UploadFile = File(...),
    x_openai_key: Optional[str] = Header(None, alias="X-OpenAI-Key"),
):
    if not audio.content_type or not audio.content_type.startswith("audio"):
        # Accept any file since browsers may not set correct content type
        pass

    audio_bytes = await audio.read()
    if len(audio_bytes) == 0:
        raise HTTPException(status_code=400, detail="Empty audio file")

    try:
        text = await voice_service.transcribe_audio(
            audio_bytes=audio_bytes,
            openai_key=x_openai_key,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transcription failed: {str(e)}")

    return TranscribeResponse(text=text)


@router.post("/synthesize")
async def synthesize_speech(
    text: str = Query(..., max_length=500),
    language: str = Query("hi"),
    x_elevenlabs_key: Optional[str] = Header(None, alias="X-ElevenLabs-Key"),
):
    if not text.strip():
        raise HTTPException(status_code=400, detail="Text is required")

    try:
        audio_bytes = await voice_service.synthesize_speech(
            text=text,
            language=language,
            elevenlabs_key=x_elevenlabs_key,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Speech synthesis failed: {str(e)}")

    return StreamingResponse(
        io.BytesIO(audio_bytes),
        media_type="audio/mpeg",
        headers={"Content-Disposition": "inline; filename=speech.mp3"},
    )
