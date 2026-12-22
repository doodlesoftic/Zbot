import { cookies } from "next/headers";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  businessName?: string;
  plan?: string;
  trialStart: string;
  trialEnd: string;
  verified: boolean;
}

export const SESSION_COOKIE = "zbot_session";

export function isDemoAuthMode(): boolean {
  return !(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function createTrialWindow() {
  const start = new Date();
  const end = new Date(start.getTime() + 7 * 24 * 60 * 60 * 1000);
  return {
    trialStart: start.toISOString().slice(0, 10),
    trialEnd: end.toISOString().slice(0, 10),
  };
}

export async function getSessionUser(): Promise<AuthUser | null> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64url").toString("utf8")) as AuthUser;
  } catch {
    return null;
  }
}

export function encodeSession(user: AuthUser): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
}
