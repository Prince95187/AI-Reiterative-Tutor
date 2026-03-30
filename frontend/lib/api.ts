import { getToken, getApiKeys } from "./auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function buildHeaders(extra?: Record<string, string>): Record<string, string> {
  const token = getToken();
  const keys = getApiKeys();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(keys.openai ? { "X-OpenAI-Key": keys.openai } : {}),
    ...(keys.google ? { "X-Google-Key": keys.google } : {}),
    ...(keys.elevenlabs ? { "X-ElevenLabs-Key": keys.elevenlabs } : {}),
    ...extra,
  };
  return headers;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...buildHeaders(),
      ...(options.headers as Record<string, string>),
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }

  return res.json() as Promise<T>;
}

// Auth
export const authApi = {
  signup: (data: {
    name: string;
    email: string;
    password: string;
    age?: number;
    language: string;
    interests?: string[];
  }) => request<{ token: string; user: object }>("/auth/signup", { method: "POST", body: JSON.stringify(data) }),

  login: (email: string, password: string) =>
    request<{ token: string; user: object }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  me: () => request<object>("/auth/me"),
};

// Modules
export const modulesApi = {
  generate: (data: {
    topic: string;
    language: string;
    learning_style: string;
    user_id?: number;
  }) => request<{ modules: Module[] }>("/modules/generate", { method: "POST", body: JSON.stringify(data) }),

  listByUser: (userId: number) =>
    request<Module[]>(`/modules/${userId}`),

  getDetail: (id: number) =>
    request<Module>(`/modules/detail/${id}`),
};

// Evaluation
export const evaluationApi = {
  answer: (data: {
    question: string;
    user_answer: string;
    module_id: number;
  }) =>
    request<{
      correct: boolean;
      score: number;
      explanation: string;
      next_action: "next_module" | "reteach";
    }>("/evaluate/answer", { method: "POST", body: JSON.stringify(data) }),

  reteach: (data: { module_id: number; weak_concept: string }) =>
    request<{ content: object }>("/evaluate/reteach", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Voice
export const voiceApi = {
  transcribe: async (audioBlob: Blob): Promise<{ text: string }> => {
    const keys = getApiKeys();
    const token = getToken();
    const form = new FormData();
    form.append("audio", audioBlob, "recording.webm");
    const headers: Record<string, string> = {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(keys.openai ? { "X-OpenAI-Key": keys.openai } : {}),
    };
    const res = await fetch(`${API_BASE}/voice/transcribe`, {
      method: "POST",
      headers,
      body: form,
    });
    if (!res.ok) throw new Error("Transcription failed");
    return res.json();
  },

  synthesize: (text: string, language: string) =>
    `${API_BASE}/voice/synthesize?text=${encodeURIComponent(text)}&language=${language}`,
};

// Progress
export const progressApi = {
  get: (userId: number) =>
    request<{
      xp: number;
      completed_modules: number;
      weak_topics: string[];
      overall_score: number;
    }>(`/progress/${userId}`),

  update: (data: { module_id: number; status: string; score: number }) =>
    request<{ success: boolean }>("/progress/update", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

// Types
export interface Slide {
  id?: number;
  title: string;
  content: string;
  key_points: string[];
  order_index: number;
}

export interface Module {
  id: number;
  topic: string;
  learning_style: string;
  language: string;
  title: string;
  description: string;
  slides: Slide[];
  evaluation_questions: EvalQuestion[];
  created_at: string;
}

export interface EvalQuestion {
  question: string;
  options?: string[];
  correct_answer: string;
  explanation: string;
}
