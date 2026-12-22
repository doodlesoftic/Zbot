import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { createTrialWindow, encodeSession, SESSION_COOKIE, type AuthUser } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  businessName: z.string().min(1),
  whatsapp: z.string().min(6),
  teamSize: z.string().min(1),
  goal: z.string().min(1),
  plan: z.string().optional(),
  termsAccepted: z.literal(true),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ action: string[] }> }
) {
  const { action } = await params;
  const op = action[0];
  const ip = req.headers.get("x-forwarded-for") || "local";

  if (!checkRateLimit(`auth:${op}:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a minute." },
      { status: 429 }
    );
  }

  if (op === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(SESSION_COOKIE);
    return res;
  }

  const body = await req.json().catch(() => ({}));

  if (op === "login") {
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }
    const trial = createTrialWindow();
    const user: AuthUser = {
      id: "demo-user",
      email: parsed.data.email,
      name: parsed.data.email.split("@")[0],
      verified: true,
      ...trial,
    };
    const res = NextResponse.json({ ok: true, user });
    res.cookies.set(SESSION_COOKIE, encodeSession(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }

  if (op === "signup") {
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }
    const trial = createTrialWindow();
    const user: AuthUser = {
      id: "demo-user",
      email: parsed.data.email,
      name: parsed.data.name,
      businessName: parsed.data.businessName,
      plan: parsed.data.plan || "growth",
      verified: false,
      ...trial,
    };
    const res = NextResponse.json({ ok: true, user });
    res.cookies.set(SESSION_COOKIE, encodeSession(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }

  if (op === "forgot-password" || op === "reset-password" || op === "resend-verification") {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 404 });
}
