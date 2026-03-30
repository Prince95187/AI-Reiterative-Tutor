# AI Reiterative Tutor

> **Learn Anything, in Your Language** — An AI-powered adaptive learning platform supporting 22 Indian languages.

![Tech Stack](https://img.shields.io/badge/Frontend-Next.js%2014-black?logo=next.js)
![Tech Stack](https://img.shields.io/badge/Backend-FastAPI-green?logo=fastapi)
![Tech Stack](https://img.shields.io/badge/AI-GPT--4%20%2B%20Whisper-orange?logo=openai)
![Tech Stack](https://img.shields.io/badge/DB-PostgreSQL-blue?logo=postgresql)

---

## ✨ Features

- 🧠 **AI-Powered Lessons** — GPT-4 generates modular lessons with slides, explanations, and quizzes
- 🌐 **22 Indian Languages** — Hindi, Tamil, Telugu, Kannada, Bengali, Malayalam, and 16 more
- 🎤 **Voice Interaction** — Ask questions via voice (Whisper AI transcription)
- 🔄 **Reiterative Teaching** — AI re-teaches weak concepts until mastery
- 📊 **Progress Dashboard** — XP points, completed modules, weak areas, overall score
- 🎨 **Beautiful Dark UI** — Glass-morphism cards, gradient text, cosmic color palette

---

## 🏗️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | Next.js 14, TypeScript, Tailwind CSS, ShadCN UI |
| Backend   | FastAPI (Python 3.11), PostgreSQL, SQLAlchemy, Alembic |
| AI        | OpenAI GPT-4o-mini, Whisper API     |
| Languages | deep-translator, Google Translate API |
| TTS       | gTTS (free), ElevenLabs (premium)   |
| Auth      | JWT (python-jose + bcrypt)          |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- PostgreSQL 14+

### Option 1: Docker Compose (Recommended)

```bash
# Clone and start everything
git clone <repo-url>
cd AI-Reiterative-Tutor

# Copy and configure environment
cp backend/.env.example backend/.env
# Edit backend/.env with your database and API keys

docker-compose up -d
```

App will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

### Option 2: Manual Setup

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL and SECRET_KEY

# Run database migrations
alembic upgrade head

# Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000

# Start development server
npm run dev
```

---

## 🔑 API Keys Setup

The app supports user-provided API keys stored in browser `localStorage`. Navigate to **Settings** page after login to add:

| Key | Purpose | Required |
|-----|---------|----------|
| OpenAI API Key | GPT-4 lesson generation + Whisper voice | ✅ Required |
| Google Translate API | Translate lessons to Indian languages | Optional (uses free fallback) |
| ElevenLabs API Key | Premium voice narration | Optional (uses gTTS free) |

Keys are sent as HTTP headers with each request:
- `X-OpenAI-Key`
- `X-Google-Key`  
- `X-ElevenLabs-Key`

The backend reads user keys first, then falls back to server environment variables.

---

## 📡 API Endpoints

```
POST /auth/signup          Register new user
POST /auth/login           Login → JWT token
GET  /auth/me              Get current user

POST /modules/generate     Generate AI lesson modules
GET  /modules/{user_id}    List user's modules
GET  /modules/detail/{id}  Get single module with slides

POST /evaluate/answer      Evaluate Q&A answer
POST /evaluate/reteach     Get re-teaching content

POST /voice/transcribe     Transcribe audio (Whisper)
POST /voice/synthesize     Text-to-speech (gTTS/ElevenLabs)

GET  /progress/{user_id}   Get user progress & XP
POST /progress/update      Update module progress
```

Full interactive docs: http://localhost:8000/docs

---

## 🌍 Supported Languages

| Language | Native | ISO |
|----------|--------|-----|
| Hindi | हिंदी | hi |
| Tamil | தமிழ் | ta |
| Telugu | తెలుగు | te |
| Kannada | ಕನ್ನಡ | kn |
| Bengali | বাংলা | bn |
| Malayalam | മലയാളം | ml |
| Marathi | मराठी | mr |
| Gujarati | ગુજરાતી | gu |
| Punjabi | ਪੰਜਾਬੀ | pa |
| Odia | ଓଡ଼ିଆ | or |
| Assamese | অসমীয়া | as |
| Urdu | اردو | ur |
| Sanskrit | संस्कृतम् | sa |
| Nepali | नेपाली | ne |
| Sindhi | سنڌي | sd |
| Kashmiri | कॉशुर | ks |
| Maithili | मैथिली | mai |
| Konkani | कोंकणी | kok |
| Dogri | डोगरी | doi |
| Bodo | बड़ो | brx |
| Manipuri | মৈতৈলোন্ | mni |
| Santali | ᱥᱟᱱᱛᱟᱲᱤ | sat |

---

## 📁 Project Structure

```
AI-Reiterative-Tutor/
├── frontend/                   # Next.js 14 app
│   ├── app/                    # App Router pages
│   │   ├── page.tsx            # Landing page
│   │   ├── auth/               # Login & Signup
│   │   ├── dashboard/          # Progress dashboard
│   │   ├── learn/[topicId]/    # Slide viewer
│   │   └── settings/           # API keys settings
│   ├── components/             # React components
│   │   ├── Sidebar.tsx
│   │   ├── SlideViewer.tsx     # Animated slide viewer
│   │   ├── ChatWidget.tsx      # Floating AI chat
│   │   ├── EvaluationModal.tsx # Q&A evaluation
│   │   ├── ProgressBar.tsx
│   │   ├── ModuleCard.tsx
│   │   ├── LanguageSelector.tsx
│   │   ├── ApiKeySettings.tsx
│   │   └── XpBadge.tsx
│   └── lib/                    # Utilities
│       ├── api.ts              # API client
│       ├── auth.ts             # JWT helpers
│       ├── languages.ts        # 22 Indian languages
│       └── utils.ts
│
├── backend/                    # FastAPI app
│   ├── main.py                 # App entry + CORS
│   ├── config.py               # Settings (pydantic)
│   ├── database.py             # SQLAlchemy setup
│   ├── models/                 # DB models
│   │   ├── user.py
│   │   ├── module.py           # Module + Slide
│   │   └── progress.py         # Progress + Evaluation
│   ├── routes/                 # API endpoints
│   │   ├── auth.py
│   │   ├── modules.py
│   │   ├── evaluation.py
│   │   ├── voice.py
│   │   └── progress.py
│   ├── services/               # Business logic
│   │   ├── ai_service.py       # OpenAI GPT-4 calls
│   │   ├── voice_service.py    # Whisper + gTTS
│   │   ├── translate_service.py # Google Translate
│   │   └── auth_service.py     # JWT
│   └── alembic/                # DB migrations
│
└── docker-compose.yml          # One-command setup
```

---

## 🎨 UI Design

The UI features a **cosmic dark theme** with:
- Background: `#0a0a0f` (near-black)
- Primary: `#6366f1` (indigo)
- Secondary: `#8b5cf6` (violet)
- Accent: `#06b6d4` (cyan)
- Glass-morphism cards with `backdrop-blur`
- Gradient text effects
- Floating orb decorations
- Smooth CSS transitions on all interactions
- XP badge with golden glow animation
- Progress bar with animated gradient

---

## 📄 License

MIT © 2024 AI Reiterative Tutor