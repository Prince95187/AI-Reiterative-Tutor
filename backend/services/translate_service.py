from typing import Optional
from config import settings


async def translate_text(text: str, target_lang: str, api_key: Optional[str] = None) -> str:
    """Translate text using deep-translator (free) or Google Translate API."""
    if not text or target_lang == "en":
        return text

    try:
        # Try Google Translate API first if key provided
        if api_key:
            return await _google_translate_api(text, target_lang, api_key)

        # Fall back to deep-translator (free, no key needed)
        return _deep_translate(text, target_lang)
    except Exception as e:
        print(f"Translation failed: {e}")
        return text  # Return original if translation fails


def _deep_translate(text: str, target_lang: str) -> str:
    """Use deep-translator library (free)."""
    from deep_translator import GoogleTranslator

    # Map some ISO codes deep-translator doesn't support directly
    lang_map = {
        "kok": "hi",   # Konkani -> Hindi fallback
        "doi": "hi",   # Dogri -> Hindi fallback
        "brx": "hi",   # Bodo -> Hindi fallback
        "mni": "bn",   # Manipuri -> Bengali fallback
        "sat": "hi",   # Santali -> Hindi fallback
        "mai": "hi",   # Maithili -> Hindi fallback
    }
    lang = lang_map.get(target_lang, target_lang)

    # deep-translator has a 5000 char limit per request
    if len(text) > 4900:
        chunks = [text[i:i+4900] for i in range(0, len(text), 4900)]
        translated_chunks = []
        for chunk in chunks:
            translated = GoogleTranslator(source="en", target=lang).translate(chunk)
            translated_chunks.append(translated or chunk)
        return " ".join(translated_chunks)

    result = GoogleTranslator(source="en", target=lang).translate(text)
    return result or text


async def _google_translate_api(text: str, target_lang: str, api_key: str) -> str:
    """Use official Google Translate REST API."""
    import httpx

    url = "https://translation.googleapis.com/language/translate/v2"
    async with httpx.AsyncClient() as client:
        response = await client.post(
            url,
            params={"key": api_key},
            json={"q": text, "target": target_lang, "format": "text"},
        )
        response.raise_for_status()
        data = response.json()
        return data["data"]["translations"][0]["translatedText"]
