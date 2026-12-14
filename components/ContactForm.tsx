'use client';
import { useEffect, useState } from 'react';
import { IconArrowUpRight } from '@tabler/icons-react';
export default function ContactForm() {
  const [packageName, setPackageName] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  useEffect(() => { setPackageName((new URLSearchParams(window.location.search).get('pakiet') || '').replace(/[\r\n]/g, ' ').slice(0, 100)); }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true); setStatus('');
    try {
      const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))), headers: { 'Content-Type': 'application/json' } });
      if (!response.ok) throw new Error('Błąd wysyłki');
      form.reset(); setStatus('Dziękuję za wiadomość. Odezwę się do Ciebie.');
    } catch { setStatus('Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz na oferta@web-boost.pl.'); }
    finally { setSending(false); }
  }
  return <form id="formularz" className="contact-form" onSubmit={submit}>
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Strona internetowa</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off"/></div>
    {packageName && <p className="selected-package">Wybrany temat: <strong>{packageName}</strong></p>}
    <input type="hidden" name="package" value={packageName}/>
    <label htmlFor="name">Imię i nazwisko <span aria-hidden="true">*</span></label><input id="name" name="name" autoComplete="name" placeholder="Np. Jan Kowalski" required maxLength={100}/>
    <label htmlFor="email">Adres e-mail <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="Np. kontakt@przyklad.pl" required maxLength={254}/>
    <label htmlFor="project-type">Co chcesz zrealizować? <span aria-hidden="true">*</span></label><select id="project-type" name="projectType" defaultValue="" required><option value="" disabled>Wybierz rodzaj projektu</option><option>Strona internetowa</option><option>Sklep internetowy</option><option>Aplikacja webowa</option><option>Pozycjonowanie i SEO</option><option>Opieka i rozwój</option><option>Inny projekt</option></select>
    <label htmlFor="message">Opowiedz mi o projekcie <span aria-hidden="true">*</span></label><textarea id="message" name="message" rows={4} placeholder="Opisz cel, założenia i oczekiwane funkcje…" required maxLength={5000}/>
    <button type="submit" className="button" disabled={sending}>{sending ? 'Wysyłanie…' : 'Wyślij zapytanie'} <IconArrowUpRight size={18} aria-hidden="true"/></button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}

