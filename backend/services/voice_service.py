import io
from typing import Optional
from openai import OpenAI
from config import settings


def get_openai_client(api_key: Optional[str] = None) -> OpenAI:
    key = api_key or settings.OPENAI_API_KEY
    if not key:
        raise ValueError("No OpenAI API key provided.")
    return OpenAI(api_key=key)


async def transcribe_audio(audio_bytes: bytes, openai_key: Optional[str] = None) -> str:
    """Transcribe audio using OpenAI Whisper."""
    client = get_openai_client(openai_key)

    audio_file = io.BytesIO(audio_bytes)
    audio_file.name = "audio.webm"

    transcript = client.audio.transcriptions.create(
        model="whisper-1",
        file=audio_file,
        response_format="text",
    )
    return str(transcript)


async def synthesize_speech(
    text: str,
    language: str,
    elevenlabs_key: Optional[str] = None,
) -> bytes:
    """Synthesize speech using gTTS (free) or ElevenLabs (premium)."""
    if elevenlabs_key:
        return await _elevenlabs_tts(text, elevenlabs_key)
    return _gtts_synthesize(text, language)


def _gtts_synthesize(text: str, language: str) -> bytes:
    """Use gTTS for free text-to-speech."""
    from gtts import gTTS
    import io

    lang_map = {
        "kok": "hi", "doi": "hi", "brx": "hi",
        "mni": "bn", "sat": "hi", "mai": "hi",
        "ks": "ur", "sd": "ur",
    }
    lang = lang_map.get(language, language)

    tts = gTTS(text=text[:500], lang=lang, slow=False)
    buf = io.BytesIO()
    tts.write_to_fp(buf)
    buf.seek(0)
    return buf.read()


async def _elevenlabs_tts(text: str, api_key: str) -> bytes:
    """Use ElevenLabs for premium voice synthesis."""
    import httpx

    voice_id = "21m00Tcm4TlvDq8ikWAM"  # Rachel voice
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"

    async with httpx.AsyncClient() as client:
        response = await client.post(
            url,
            headers={
                "xi-api-key": api_key,
                "Content-Type": "application/json",
            },
            json={
                "text": text[:500],
                "model_id": "eleven_multilingual_v2",
                "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
            },
        )
        response.raise_for_status()
        return response.content
