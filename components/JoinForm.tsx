"use client";
import { useRef, useState, type FormEvent } from "react";
import { Icon } from "./Icons";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => /^\d{7,15}$/.test(v.replace(/[\s\-().+]/g, ""));

export default function JoinForm() {
  const [error, setError] = useState("");
  const [bad, setBad] = useState<"email" | "phone" | "both" | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  function fail(msg: string, field: "email" | "phone" | "both") {
    setError(msg);
    setBad(field);
    (field === "phone" ? phoneRef : emailRef).current?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setBad(null);
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (d.website) return; // honeypot
    const email = (d.email || "").trim(), phone = (d.phone || "").trim();

    if (!email && !phone) return fail("Please add an email or a phone number so we can reach you.", "both");
    if (email && !emailOk(email)) return fail("That email doesn't look right. Check it and try again, e.g. name@example.com.", "email");
    if (phone && !phoneOk(phone)) return fail("That phone number doesn't look right. Use 7–15 digits, with country code if you can.", "phone");

    setBusy(true);
    try {
      const r = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: d.role, name: (d.name || "").trim(), email, phone }),
      });
      if (!r.ok) throw new Error();
      setDone(true);
      setTimeout(() => doneRef.current?.focus(), 0);
    } catch {
      setError("Something went wrong sending that. Please try again, or message us on Instagram.");
      setBusy(false);
    }
  }

  const clear = () => { setError(""); setBad(null); };

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-3xl border border-line bg-cream-3 px-6 py-14 text-center outline-none">
        <Icon name="check" className="mx-auto mb-4 h-14 w-14 rounded-full bg-forest-2 p-3.5 text-cream" />
        <h3 className="text-[1.8rem] font-normal tracking-tight">Thank you, you&apos;re in.</h3>
        <p className="mx-auto mb-6 mt-2.5 max-w-[34ch] text-ink-2">We&apos;ll be in touch soon. Meanwhile, follow the journey on Instagram.</p>
        <a className="btn btn-ghost" href="https://www.instagram.com/vaayu.culture/" target="_blank" rel="noopener noreferrer">@vaayu.culture</a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-cream-3 p-5 sm:p-9">
      <fieldset className="mb-6 flex flex-wrap gap-2 border-0 p-0">
        <legend className="mb-2 text-[13px] text-ink-2">I&apos;m joining as</legend>
        {[["traveller", "Traveller"], ["host", "Host"]].map(([v, l], i) => (
          <label key={v} className="flex-1">
            <input type="radio" name="role" value={v} defaultChecked={i === 0} className="peer sr-only" />
            <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-line font-medium transition peer-checked:border-forest-2 peer-checked:bg-forest-2 peer-checked:text-cream peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-moss">{l}</span>
          </label>
        ))}
      </fieldset>

      <div className="mb-4">
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Name <span className="font-normal text-ink-2">(optional)</span></label>
        <input id="name" name="name" type="text" autoComplete="name" className="input" />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
        <input ref={emailRef} id="email" name="email" type="email" autoComplete="email" inputMode="email" onInput={clear}
          aria-invalid={bad === "email" || bad === "both" || undefined} aria-describedby="contactHelp formError" className="input" />
      </div>
      <div className="mb-1">
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Phone / WhatsApp</label>
        <input ref={phoneRef} id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" onInput={clear}
          aria-invalid={bad === "phone" || bad === "both" || undefined} aria-describedby="contactHelp formError" className="input" />
      </div>
      <p id="contactHelp" className="mb-4 mt-2 text-[13px] text-ink-2">Email or phone, either one is enough.</p>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Leave blank<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <p id="formError" role="alert" className={`mb-3 text-sm font-medium text-danger ${error ? "" : "hidden"}`}>{error}</p>

      <button type="submit" disabled={busy} className="btn btn-dark w-full">
        <span>{busy ? "Sending…" : "Join Vaayu"}</span>
        <Icon name="arrow" />
      </button>
      <p className="mt-3.5 text-center text-[12.5px] text-ink-2">We&apos;ll only use your details to contact you about Vaayu Culture.</p>
    </form>
  );
}
