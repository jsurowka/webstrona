import { NextResponse } from 'next/server';

const projectTypes = new Set(['Strona internetowa', 'Sklep internetowy', 'Aplikacja webowa', 'Pozycjonowanie i SEO', 'Opieka i rozwój', 'Inny projekt']);
const invalid = () => NextResponse.json({ error: 'Sprawdź dane formularza.' }, { status: 400 });

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 12000) return invalid();
    let body: Record<string, unknown>;
    try { body = JSON.parse(raw); } catch { return invalid(); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return invalid();
    if (typeof body.website !== 'string' || body.website.trim()) {
      return NextResponse.json({ ok: true });
    }
    const { name, email, message, projectType, package: packageName } = body;
    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string' || typeof projectType !== 'string' || typeof packageName !== 'string') return invalid();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const cleanPackage = packageName.trim();
    if (!cleanName || cleanName.length > 100 || /[\r\n]/.test(cleanName) || cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || !cleanMessage || cleanMessage.length > 5000 || !projectTypes.has(projectType) || cleanPackage.length > 100 || /[\r\n]/.test(cleanPackage)) return invalid();
    const { RESEND_API_KEY, RESEND_FROM_EMAIL } = process.env;
    if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) return NextResponse.json({ error: 'Poczta nie jest skonfigurowana.' }, { status: 503 });
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: RESEND_FROM_EMAIL, to: ['oferta@web-boost.pl'], reply_to: cleanEmail, subject: 'Zapytanie ze strony Web-Boost', text: `Imię i nazwisko: ${cleanName}\nE-mail: ${cleanEmail}\nRodzaj projektu: ${projectType}\nWybrany temat: ${cleanPackage || 'Nie podano'}\n\n${cleanMessage}` }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return NextResponse.json({ error: 'Nie udało się wysłać wiadomości.' }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Nie udało się wysłać wiadomości.' }, { status: 500 });
  }
}
