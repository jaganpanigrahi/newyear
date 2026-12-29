import {
  EMAILJS_CONFIG,
  NOTIFICATION_EMAIL,
  RECIPIENT_NAME,
  TARGET_NEW_YEAR,
  WEB3FORMS_ACCESS_KEY,
} from '../data/content';
import type { DateVibeOption } from '../types';

export interface DateEmailPayload {
  recipientName?: string;
  targetYear?: number;
  vibe?: DateVibeOption | null;
}

export interface DateEmailResult {
  ok: boolean;
  provider: 'emailjs' | 'web3forms' | 'formsubmit' | 'none';
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates a romantic, inline-styled HTML email body for EmailJS or custom mailers.
 */
export function buildBeautifulDateEmailHtml({
  recipientName = RECIPIENT_NAME,
  targetYear = TARGET_NEW_YEAR,
  vibe = null,
}: DateEmailPayload): string {
  const safeName = escapeHtml(recipientName);
  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const vibeBlock = vibe
    ? `
      <div style="margin:24px 0;padding:18px 22px;border-radius:16px;background:rgba(253,230,138,0.1);border:1px dashed rgba(253,230,138,0.55);text-align:center;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#FDE68A;font-weight:700;">
          Her Chosen Date Vibe ✨
        </div>
        <div style="margin-top:8px;font-size:20px;font-weight:700;color:#FFF9EE;">
          ${escapeHtml(vibe.label)}
        </div>
        <div style="margin-top:4px;font-size:13px;color:#F9A8D4;">
          ${escapeHtml(vibe.timeHint)} · ${escapeHtml(vibe.subtitle)}
        </div>
      </div>
    `
    : `
      <div style="margin:24px 0;padding:16px 20px;border-radius:16px;background:rgba(244,114,182,0.1);border:1px solid rgba(249,168,212,0.3);text-align:center;">
        <div style="font-size:14px;color:#FDF8FC;">
          She just clicked <strong style="color:#FDE68A;">YES! ❤️</strong> on your New Year ${targetYear} date invitation!
        </div>
      </div>
    `;

  return `
    <div style="margin:0;padding:32px 16px;background:#0D0618;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#FDF8FC;">
      <div style="max-width:560px;margin:0 auto;border-radius:28px;overflow:hidden;background:linear-gradient(145deg,#1B0B2E 0%,#2B103B 52%,#160926 100%);border:1px solid rgba(253,230,138,0.35);box-shadow:0 24px 60px rgba(0,0,0,0.45);">
        <div style="padding:36px 32px 28px;text-align:center;background:radial-gradient(circle at top,rgba(244,114,182,0.22),transparent 70%);">
          <div style="display:inline-block;padding:6px 16px;border-radius:999px;border:1px solid rgba(253,230,138,0.4);background:rgba(253,230,138,0.12);color:#FDE68A;font-size:11px;font-weight:700;letter-spacing:2.2px;text-transform:uppercase;">
            Midnight Wish · ${targetYear}
          </div>
          <h1 style="margin:18px 0 8px;font-size:30px;line-height:1.2;color:#FFF9EE;font-weight:700;">
            ${safeName} Said YES! 💖
          </h1>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#F4E8F8;">
            Your New Year surprise worked like magic — it&apos;s officially a date!
          </p>
        </div>

        <div style="padding:0 32px 32px;">
          ${vibeBlock}
          <table role="presentation" style="width:100%;border-collapse:collapse;font-size:13px;color:#E9D5FF;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.1);color:#F9A8D4;">From</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.1);text-align:right;color:#FFF9EE;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.1);color:#F9A8D4;">Answer</td>
              <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.1);text-align:right;color:#FDE68A;font-weight:700;">YES! ❤️</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#F9A8D4;">Moment</td>
              <td style="padding:10px 0;text-align:right;color:#FFF9EE;">${escapeHtml(timestamp)}</td>
            </tr>
          </table>

          <p style="margin:26px 0 0;text-align:center;font-size:13px;color:#F9A8D4;font-style:italic;">
            &ldquo;Here&apos;s to making ${targetYear} your most unforgettable year together.&rdquo; ✨
          </p>
        </div>
      </div>
    </div>
  `.trim();
}

/**
 * Automatically sends a celebration email to NOTIFICATION_EMAIL when she clicks YES.
 * Supports EmailJS (custom HTML), Web3Forms, and FormSubmit AJAX fallback.
 */
export async function sendDateAcceptedEmail(
  payload: DateEmailPayload = {}
): Promise<DateEmailResult> {
  const recipientName = payload.recipientName ?? RECIPIENT_NAME;
  const targetYear = payload.targetYear ?? TARGET_NEW_YEAR;
  const vibe = payload.vibe ?? null;

  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const subject = vibe
    ? `💖 ${recipientName} Picked a Date Vibe: ${vibe.label}! ✨`
    : `💖 ${recipientName} Said YES to Your Date! ✨`;

  const htmlMessage = buildBeautifulDateEmailHtml({ recipientName, targetYear, vibe });

  // 1) EmailJS (works on localhost & production, sends full custom HTML email)
  const serviceId =
    EMAILJS_CONFIG.serviceId || (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined);
  const templateId =
    EMAILJS_CONFIG.templateId || (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined);
  const publicKey =
    EMAILJS_CONFIG.publicKey || (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined);

  if (serviceId && templateId && publicKey) {
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            to_email: NOTIFICATION_EMAIL,
            subject,
            recipient_name: recipientName,
            target_year: String(targetYear),
            answer: 'YES! ❤️',
            date_vibe: vibe ? `${vibe.label} (${vibe.timeHint})` : 'Not picked yet',
            answered_at: timestamp,
            html_message: htmlMessage,
          },
        }),
      });
      if (res.ok) {
        return { ok: true, provider: 'emailjs' };
      }
      const errText = await res.text();
      console.warn('[EmailJS] Failed to send:', res.status, errText);
    } catch (err) {
      console.warn('[EmailJS] Network error:', err);
    }
  }

  // 2) Web3Forms (works on localhost & production with a single access key)
  const web3FormsKey =
    WEB3FORMS_ACCESS_KEY || (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined);
  if (web3FormsKey) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: `${recipientName} · Midnight Wish ${targetYear}`,
          Answer: 'YES! ❤️ — She wants to go on a date with you!',
          'Chosen Date Vibe': vibe
            ? `${vibe.label} (${vibe.timeHint} — ${vibe.subtitle})`
            : 'Waiting for her to pick a vibe...',
          'Answered At': timestamp,
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (res.ok && data?.success) {
        return { ok: true, provider: 'web3forms' };
      }
      console.warn('[Web3Forms] Failed to send:', res.status, data?.message ?? data);
    } catch (err) {
      console.warn('[Web3Forms] Network error:', err);
    }
  }

  // 3) FormSubmit AJAX fallback (requires a live domain + one-time activation email)
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(NOTIFICATION_EMAIL)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'box',
        _captcha: 'false',
        Celebration: `✨ New Year ${targetYear} Date Invitation ✨`,
        From: recipientName,
        'Her Answer': 'YES! ❤️ — She wants to go on a date with you!',
        'Chosen Date Vibe': vibe
          ? `${vibe.label} (${vibe.timeHint} — ${vibe.subtitle})`
          : 'Waiting for her to pick a vibe...',
        'Answered At': timestamp,
        Note: `Wishing you both a magical ${targetYear} together! 💖`,
      }),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const isSuccess = data?.success === true || data?.success === 'true';
    if (res.ok && isSuccess) {
      return { ok: true, provider: 'formsubmit' };
    }

    const message = data?.message || `HTTP ${res.status}`;
    console.warn('[FormSubmit] Could not send email:', message);
    return { ok: false, provider: 'formsubmit', error: message };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error';
    console.warn('[FormSubmit] Network error:', message);
    return { ok: false, provider: 'none', error: message };
  }
}
