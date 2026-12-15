import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => /^\d{7,15}$/.test(v.replace(/[\s\-().+]/g, ""));

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const s = (k: string, max = 200) => String(body[k] ?? "").trim().slice(0, max);
  const entry = {
    role: s("role", 20) === "host" ? "host" : "traveller",
    name: s("name", 100),
    email: s("email"),
    phone: s("phone", 30),
    ts: new Date().toISOString(),
  };

  if (!entry.email && !entry.phone) return NextResponse.json({ error: "Email or phone required" }, { status: 400 });
  if (entry.email && !emailOk(entry.email)) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  if (entry.phone && !phoneOk(entry.phone)) return NextResponse.json({ error: "Invalid phone" }, { status: 400 });

  try {
    const hook = process.env.SIGNUP_WEBHOOK_URL;
    if (hook) {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } else {
      // Local-dev fallback only. Not persistent on serverless hosts like Vercel.
      const dir = path.join(process.cwd(), "data");
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, "signups.jsonl"), JSON.stringify(entry) + "\n");
    }
  } catch {
    return NextResponse.json({ error: "Could not save" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
