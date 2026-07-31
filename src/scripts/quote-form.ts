/**
 * Client behaviour shared by every quote form on the site — the full form on
 * the quote and homepage, and the compact form embedded across product,
 * category, guide and location pages.
 *
 * Wires ALL `[data-quote-form]` elements, so a page may contain more than one.
 * Validation mirrors the server rules; the required attributes in the markup
 * drive which fields are checked, so the full and short forms need no special
 * casing here. No framework, one bundled script, runs once.
 */
import { MAX_UPLOAD_BYTES, ALLOWED_UPLOAD_EXTENSIONS } from '../lib/quote-schema';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function wire(form: HTMLFormElement): void {
  const statusBox = form.querySelector<HTMLElement>('[data-form-status]');
  const submitButton = form.querySelector<HTMLButtonElement>('[data-submit]');
  const timestamp = form.querySelector<HTMLInputElement>('[data-form-timestamp]');
  if (timestamp) timestamp.value = String(Date.now());

  function clearErrors(): void {
    for (const node of form.querySelectorAll<HTMLElement>('[data-error-for]')) {
      node.hidden = true;
      node.textContent = '';
    }
    for (const control of form.querySelectorAll<HTMLElement>('[aria-invalid]')) {
      control.removeAttribute('aria-invalid');
    }
  }

  function showError(fieldName: string, message: string): void {
    const holder = form.querySelector<HTMLElement>(`[data-error-for="${fieldName}"]`);
    const control = form.elements.namedItem(fieldName);
    if (holder) {
      holder.textContent = message;
      holder.hidden = false;
    }
    if (control instanceof HTMLElement) {
      control.setAttribute('aria-invalid', 'true');
      const describedBy = control.getAttribute('aria-describedby');
      const errorId = `${form.id}-${fieldName}-error`;
      // Fall back to the plain id if this form does not namespace errors.
      const target = holder?.id ?? errorId;
      control.setAttribute(
        'aria-describedby',
        describedBy && !describedBy.includes(target) ? `${describedBy} ${target}` : target,
      );
    }
  }

  function setStatus(tone: 'ok' | 'error', message: string): void {
    if (!statusBox) return;
    statusBox.dataset.tone = tone;
    statusBox.textContent = message;
    statusBox.hidden = false;
    statusBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function validateLocally(): boolean {
    let firstInvalid: HTMLElement | null = null;

    for (const control of Array.from(form.elements)) {
      if (
        !(control instanceof HTMLInputElement) &&
        !(control instanceof HTMLSelectElement) &&
        !(control instanceof HTMLTextAreaElement)
      )
        continue;
      if (!control.name || control.type === 'hidden' || control.type === 'file') continue;
      if (control.closest('[data-honeypot]')) continue;

      if (control.type === 'checkbox') {
        if (control.required && !(control as HTMLInputElement).checked) {
          showError(control.name, 'Please confirm you are happy for us to reply.');
          firstInvalid ??= control;
        }
        continue;
      }

      if (control.required && !control.value.trim()) {
        const labelEl = form.querySelector(`label[for="${control.id}"]`);
        const label = labelEl?.textContent?.replace('*', '').trim() ?? 'This field';
        showError(control.name, `${label} is required.`);
        firstInvalid ??= control;
        continue;
      }
      if (control.type === 'email' && control.value && !EMAIL_RE.test(control.value)) {
        showError(control.name, 'Enter a valid email address.');
        firstInvalid ??= control;
      }
    }

    const artwork = form.elements.namedItem('artwork');
    if (artwork instanceof HTMLInputElement && artwork.files && artwork.files.length > 0) {
      const file = artwork.files[0]!;
      const name = file.name.toLowerCase();
      if (!ALLOWED_UPLOAD_EXTENSIONS.some((ext) => name.endsWith(ext))) {
        showError('artwork', `Accepted file types: ${ALLOWED_UPLOAD_EXTENSIONS.join(', ')}.`);
        firstInvalid ??= artwork;
      } else if (file.size > MAX_UPLOAD_BYTES) {
        showError('artwork', 'Artwork must be 10 MB or smaller.');
        firstInvalid ??= artwork;
      }
    }

    if (firstInvalid) {
      setStatus('error', 'Please check the highlighted fields and try again.');
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();
    if (statusBox) statusBox.hidden = true;
    if (!validateLocally()) return;

    submitButton?.setAttribute('disabled', 'true');
    const originalLabel = submitButton?.textContent ?? '';
    if (submitButton) submitButton.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { accept: 'application/json' },
      });
      const payload = (await response.json()) as {
        status: 'ok' | 'error';
        message: string;
        issues?: Array<{ field: string; message: string }>;
      };

      if (payload.status === 'ok') {
        form.reset();
        // Send the visitor to the confirmation page on success.
        window.location.assign('/thank-you/');
        return;
      } else {
        for (const issue of payload.issues ?? []) showError(issue.field, issue.message);
        setStatus('error', payload.message);
      }
    } catch {
      setStatus(
        'error',
        'We could not reach the server. Please check your connection and try again, or email us directly.',
      );
    } finally {
      submitButton?.removeAttribute('disabled');
      if (submitButton) submitButton.textContent = originalLabel;
    }
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('[data-quote-form]')) {
  wire(form);
}
