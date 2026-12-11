// Shared booking contact rules (Ergin, 2026-12-11): a request must
// carry first name, surname, a valid email and a reachable phone
// number before it can be sent, so he can always reply.
export type ContactFields = {
  name: string;
  surname: string;
  email: string;
  phone: string;
};

export type ContactField = keyof ContactFields;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function invalidContactField(c: ContactFields): ContactField | null {
  if (!c.name.trim()) return 'name';
  if (!c.surname.trim()) return 'surname';
  if (!EMAIL_RE.test(c.email.trim())) return 'email';
  const digits = c.phone.replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length < 7 || digits.length > 15) return 'phone';
  return null;
}

// Email copy of the same request text that goes to WhatsApp. Fire
// and forget with keepalive: WhatsApp opens immediately and an
// email failure never blocks it.
export function sendBookingEmailCopy(text: string, c: ContactFields, phone: string) {
  try {
    void fetch('/api/booking-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        name: c.name.trim(),
        surname: c.surname.trim(),
        email: c.email.trim(),
        phone,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // WhatsApp remains the primary path.
  }
}
