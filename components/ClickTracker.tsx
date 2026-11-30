'use client';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';

// Vercel Analytics custom events for the contact actions that matter
// on this site (same setup as the Healix site): WhatsApp, call and
// email link clicks, counted wherever they appear.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) track('call_click');
      else if (href.includes('wa.me') || href.includes('whatsapp.com'))
        track('whatsapp_click');
      else if (href.startsWith('mailto:')) track('email_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
