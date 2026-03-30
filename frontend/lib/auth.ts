const TOKEN_KEY = "art_token";
const USER_KEY = "art_user";

export interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
  language: string;
  interests?: string[];
  xp_points: number;
  created_at: string;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function setUser(user: User): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export function logout(): void {
  removeToken();
  if (typeof window !== "undefined") {
    window.location.href = "/auth/login";
  }
}

export function getApiKeys(): {
  openai: string;
  google: string;
  elevenlabs: string;
} {
  if (typeof window === "undefined")
    return { openai: "", google: "", elevenlabs: "" };
  return {
    openai: localStorage.getItem("api_key_openai") || "",
    google: localStorage.getItem("api_key_google") || "",
    elevenlabs: localStorage.getItem("api_key_elevenlabs") || "",
  };
}
