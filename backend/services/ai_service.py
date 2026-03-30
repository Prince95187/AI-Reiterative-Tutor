import json
from typing import Optional
from openai import OpenAI
from config import settings

SYSTEM_PROMPT = """You are an expert educational content creator. Generate structured learning modules in JSON format.

When given a topic, create 3-5 learning modules. Each module must have:
- title: concise module title
- description: 1-2 sentence overview
- slides: array of 3-5 slides, each with:
  - title: slide title
  - content: 2-3 paragraph explanation (thorough, educational)
  - key_points: array of 3-5 bullet point takeaways
- evaluation_questions: array of 3 questions, each with:
  - question: the question text
  - options: array of 4 multiple choice options (A, B, C, D format)
  - correct_answer: the correct option text
  - explanation: why it's correct

Return ONLY valid JSON with structure: {"modules": [...]}
Do not include any text before or after the JSON."""


def get_openai_client(api_key: Optional[str] = None) -> OpenAI:
    key = api_key or settings.OPENAI_API_KEY
    if not key:
        raise ValueError("No OpenAI API key provided. Please add it in Settings.")
    return OpenAI(api_key=key)


async def generate_modules(
    topic: str,
    language: str,
    learning_style: str,
    openai_key: Optional[str] = None,
    google_key: Optional[str] = None,
) -> list[dict]:
    client = get_openai_client(openai_key)

    style_instruction = {
        "visual": "Focus on visual descriptions, diagrams described in text, and structured layouts.",
        "auditory": "Write in a conversational, narrative style as if explaining out loud.",
        "reading": "Use detailed text explanations with references and definitions.",
        "kinesthetic": "Use practical examples, hands-on scenarios, and real-world applications.",
    }.get(learning_style, "")

    prompt = f"""Create a comprehensive learning course on: "{topic}"

Learning style: {learning_style}. {style_instruction}

Generate 3-5 modules that progressively cover the topic from fundamentals to advanced concepts.
Make the content thorough, educational, and engaging.

Return as JSON: {{"modules": [...]}}"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt},
        ],
        response_format={"type": "json_object"},
        temperature=0.7,
        max_tokens=4000,
    )

    content = response.choices[0].message.content
    data = json.loads(content)
    modules = data.get("modules", [])

    # Translate if language is not English
    if language != "en" and modules:
        modules = await translate_modules(modules, language, google_key)

    return modules


async def translate_modules(modules: list[dict], target_lang: str, google_key: Optional[str] = None) -> list[dict]:
    try:
        from services.translate_service import translate_text

        for module in modules:
            module["title"] = await translate_text(module.get("title", ""), target_lang, google_key)
            module["description"] = await translate_text(module.get("description", ""), target_lang, google_key)

            for slide in module.get("slides", []):
                slide["title"] = await translate_text(slide.get("title", ""), target_lang, google_key)
                slide["content"] = await translate_text(slide.get("content", ""), target_lang, google_key)
                slide["key_points"] = [
                    await translate_text(kp, target_lang, google_key)
                    for kp in slide.get("key_points", [])
                ]

            for q in module.get("evaluation_questions", []):
                q["question"] = await translate_text(q.get("question", ""), target_lang, google_key)
                q["explanation"] = await translate_text(q.get("explanation", ""), target_lang, google_key)
                if q.get("options"):
                    q["options"] = [
                        await translate_text(opt, target_lang, google_key)
                        for opt in q["options"]
                    ]
                q["correct_answer"] = await translate_text(q.get("correct_answer", ""), target_lang, google_key)
    except Exception as e:
        print(f"Translation error (falling back to English): {e}")

    return modules


async def evaluate_answer(
    question: str,
    user_answer: str,
    module_context: str,
    openai_key: Optional[str] = None,
) -> dict:
    client = get_openai_client(openai_key)

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": """You are an educational evaluator. Evaluate the student's answer and return JSON with:
{
  "correct": boolean,
  "score": number (0-100),
  "explanation": "detailed feedback",
  "next_action": "next_module" or "reteach"
}
Be encouraging but accurate. If score >= 60, next_action = "next_module", else "reteach".""",
            },
            {
                "role": "user",
                "content": f"Module context: {module_context[:500]}\n\nQuestion: {question}\n\nStudent's answer: {user_answer}",
            },
        ],
        response_format={"type": "json_object"},
        temperature=0.3,
    )

    return json.loads(response.choices[0].message.content)


async def generate_reteach_content(
    weak_concept: str,
    module_title: str,
    openai_key: Optional[str] = None,
) -> str:
    client = get_openai_client(openai_key)

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "You are a patient teacher. Re-explain concepts clearly using different analogies and examples.",
            },
            {
                "role": "user",
                "content": f"The student struggled with: '{weak_concept}' in the module '{module_title}'. Re-explain this concept in a different, clearer way with a practical example.",
            },
        ],
        temperature=0.7,
        max_tokens=500,
    )

    return response.choices[0].message.content
