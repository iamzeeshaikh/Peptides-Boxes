/**
 * Field definitions for the quote request form.
 *
 * The same definition drives the rendered markup and the server-side
 * validation, so the two cannot drift apart. Client-side checks are a
 * convenience only — every rule here is re-applied on the server.
 */

export type FieldKind = 'text' | 'email' | 'tel' | 'number' | 'date' | 'select' | 'textarea';

export interface QuoteField {
  name: string;
  label: string;
  kind: FieldKind;
  required: boolean;
  /** Help text rendered under the label and referenced by aria-describedby. */
  hint?: string;
  placeholder?: string;
  autocomplete?: string;
  options?: string[];
  maxLength?: number;
  min?: number;
  max?: number;
  /** Layout width within the two-column grid. */
  span?: 'half' | 'full';
}

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_UPLOAD_EXTENSIONS = [
  '.pdf',
  '.ai',
  '.eps',
  '.svg',
  '.zip',
  '.png',
  '.jpg',
  '.jpeg',
  '.tif',
  '.tiff',
] as const;

export const ALLOWED_UPLOAD_MIME = [
  'application/pdf',
  'application/postscript',
  'application/illustrator',
  'image/svg+xml',
  'application/zip',
  'application/x-zip-compressed',
  'image/png',
  'image/jpeg',
  'image/tiff',
] as const;

/** Honeypot field. A real person never sees or fills this. */
export const HONEYPOT_FIELD = 'company_website';

/** Hidden timestamp used to reject submissions completed implausibly fast. */
export const TIMESTAMP_FIELD = 'form_rendered_at';
export const MIN_FILL_SECONDS = 3;

export const BOX_STYLE_OPTIONS = [
  'Not sure yet — please advise',
  'Vial size carton (2ml / 3ml / 5ml / 10ml)',
  'Single vial box with insert',
  'Multi-vial kit box',
  'Rigid box with magnetic closure',
  'Tuck end folding carton',
  'Two-piece lid and base',
  'Sleeve and tray',
  'Flip top box',
  'Window box',
  'Counter display unit',
  'Shipping box or insulated mailer',
  'Vial labels only',
  'Other (describe below)',
];

export const VIAL_SIZE_OPTIONS = [
  'Not decided yet',
  '2ml',
  '3ml',
  '5ml',
  '10ml',
  '20ml',
  '30ml',
  'Ampoule',
  'Pen or prefilled syringe',
  'Mixed sizes',
  'Other',
];

export const MATERIAL_OPTIONS = [
  'Recommend one for me',
  'SBS paperboard',
  'Kraft paperboard',
  'Rigid chipboard',
  'Corrugated board',
  'Recyclable paper-based only',
];

export const INSERT_OPTIONS = [
  'Recommend one for me',
  'Die-cut paperboard',
  'EVA foam',
  'Folded partitions',
  'Moulded or blister tray',
  'Moulded pulp',
  'No insert needed',
];

export const quoteFields: QuoteField[] = [
  {
    name: 'fullName',
    label: 'Full name',
    kind: 'text',
    required: true,
    autocomplete: 'name',
    maxLength: 120,
    span: 'half',
  },
  {
    name: 'email',
    label: 'Business email',
    kind: 'email',
    required: true,
    autocomplete: 'email',
    maxLength: 200,
    span: 'half',
    hint: 'We reply to this address with your specification and price.',
  },
  {
    name: 'phone',
    label: 'Phone',
    kind: 'tel',
    required: false,
    autocomplete: 'tel',
    maxLength: 40,
    span: 'half',
  },
  {
    name: 'company',
    label: 'Company name',
    kind: 'text',
    required: false,
    autocomplete: 'organization',
    maxLength: 160,
    span: 'half',
  },
  {
    name: 'productType',
    label: 'Product or box style',
    kind: 'select',
    required: true,
    options: BOX_STYLE_OPTIONS,
    span: 'half',
  },
  {
    name: 'vialSize',
    label: 'Vial size',
    kind: 'select',
    required: true,
    options: VIAL_SIZE_OPTIONS,
    span: 'half',
  },
  {
    name: 'vialsPerBox',
    label: 'Number of vials per box',
    kind: 'number',
    required: false,
    min: 1,
    max: 500,
    span: 'half',
    hint: 'Leave blank if you are ordering labels only.',
  },
  {
    name: 'quantity',
    label: 'Required quantity',
    kind: 'text',
    required: true,
    maxLength: 60,
    placeholder: 'e.g. 1,000 units',
    span: 'half',
    hint: 'An approximate figure is fine at this stage.',
  },
  {
    name: 'dimensions',
    label: 'Box dimensions',
    kind: 'text',
    required: false,
    maxLength: 160,
    placeholder: 'Length × width × height, internal',
    span: 'full',
    hint: 'If you do not have these, send your vial dimensions instead and we will work them out.',
  },
  {
    name: 'material',
    label: 'Material preference',
    kind: 'select',
    required: false,
    options: MATERIAL_OPTIONS,
    span: 'half',
  },
  {
    name: 'insert',
    label: 'Insert preference',
    kind: 'select',
    required: false,
    options: INSERT_OPTIONS,
    span: 'half',
  },
  {
    name: 'printing',
    label: 'Printing requirements',
    kind: 'text',
    required: false,
    maxLength: 200,
    placeholder: 'e.g. CMYK outside, one PMS colour, inside print',
    span: 'half',
  },
  {
    name: 'finishing',
    label: 'Finishing requirements',
    kind: 'text',
    required: false,
    maxLength: 200,
    placeholder: 'e.g. matte lamination, spot UV on logo',
    span: 'half',
  },
  {
    name: 'destination',
    label: 'Shipping destination',
    kind: 'text',
    required: true,
    maxLength: 120,
    placeholder: 'City and state',
    autocomplete: 'address-level2',
    span: 'half',
  },
  {
    name: 'requiredDate',
    label: 'Required date',
    kind: 'date',
    required: false,
    span: 'half',
    hint: 'Tell us if you are working to a fixed deadline.',
  },
  {
    name: 'details',
    label: 'Additional details',
    kind: 'textarea',
    required: false,
    maxLength: 4000,
    span: 'full',
    hint: 'Anything else that affects the specification — how the pack travels, what else goes in the box, storage conditions.',
  },
];

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface ValidatedQuote {
  values: Record<string, string>;
  attachment: { name: string; size: number; type: string } | null;
  formType: 'full' | 'short';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Hidden field naming which form variant was submitted. */
export const FORM_TYPE_FIELD = 'formType';
/** Hidden field carrying the page a short-form enquiry came from. */
export const SOURCE_PAGE_FIELD = 'sourcePage';

/** Fields required on the compact form embedded across the site. */
const SHORT_REQUIRED = new Set(['fullName', 'email', 'details']);

/**
 * Server-side validation. Returns either the cleaned values or a list of
 * issues. Deliberately conservative: unknown fields are dropped rather than
 * passed through.
 */
export function validateQuote(form: FormData): {
  ok: boolean;
  issues: ValidationIssue[];
  data?: ValidatedQuote;
} {
  const issues: ValidationIssue[] = [];
  const values: Record<string, string> = {};

  const formType: 'full' | 'short' =
    form.get(FORM_TYPE_FIELD) === 'short' ? 'short' : 'full';

  // Where a short-form enquiry originated (product/category/page title).
  const sourcePage = (form.get(SOURCE_PAGE_FIELD) ?? '').toString().trim().slice(0, 160);
  if (sourcePage) values.sourcePage = sourcePage;

  // Honeypot — a filled value means an automated submission.
  const honeypot = form.get(HONEYPOT_FIELD);
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    return { ok: false, issues: [{ field: HONEYPOT_FIELD, message: 'Rejected.' }] };
  }

  // Timing check.
  const renderedAt = Number(form.get(TIMESTAMP_FIELD));
  if (Number.isFinite(renderedAt) && renderedAt > 0) {
    const elapsedSeconds = (Date.now() - renderedAt) / 1000;
    if (elapsedSeconds < MIN_FILL_SECONDS) {
      return { ok: false, issues: [{ field: TIMESTAMP_FIELD, message: 'Rejected.' }] };
    }
  }

  for (const field of quoteFields) {
    const raw = form.get(field.name);
    const value = typeof raw === 'string' ? raw.trim() : '';

    const required =
      formType === 'short' ? SHORT_REQUIRED.has(field.name) : field.required;

    if (required && value === '') {
      issues.push({ field: field.name, message: `${field.label} is required.` });
      continue;
    }
    if (value === '') {
      values[field.name] = '';
      continue;
    }
    if (field.maxLength && value.length > field.maxLength) {
      issues.push({
        field: field.name,
        message: `${field.label} must be ${field.maxLength} characters or fewer.`,
      });
      continue;
    }
    if (field.kind === 'email' && !EMAIL_PATTERN.test(value)) {
      issues.push({ field: field.name, message: 'Enter a valid email address.' });
      continue;
    }
    if (field.kind === 'number') {
      const parsed = Number(value);
      if (!Number.isFinite(parsed) || parsed < (field.min ?? 0) || parsed > (field.max ?? 1e9)) {
        issues.push({ field: field.name, message: `${field.label} is out of range.` });
        continue;
      }
    }
    if (field.kind === 'select' && field.options && !field.options.includes(value)) {
      issues.push({ field: field.name, message: `Choose a valid option for ${field.label}.` });
      continue;
    }
    values[field.name] = value;
  }

  if (form.get('consent') !== 'yes') {
    issues.push({ field: 'consent', message: 'Please confirm you are happy for us to reply.' });
  }

  let attachment: ValidatedQuote['attachment'] = null;
  const file = form.get('artwork');
  if (file && typeof file === 'object' && 'size' in file && (file as File).size > 0) {
    const upload = file as File;
    const lowerName = upload.name.toLowerCase();
    const extensionAllowed = ALLOWED_UPLOAD_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const mimeAllowed =
      upload.type === '' || (ALLOWED_UPLOAD_MIME as readonly string[]).includes(upload.type);

    if (!extensionAllowed || !mimeAllowed) {
      issues.push({
        field: 'artwork',
        message: `Accepted file types: ${ALLOWED_UPLOAD_EXTENSIONS.join(', ')}.`,
      });
    } else if (upload.size > MAX_UPLOAD_BYTES) {
      issues.push({ field: 'artwork', message: 'Artwork must be 10 MB or smaller.' });
    } else {
      attachment = {
        // Never trust the supplied filename: strip any path information.
        name: upload.name.replace(/[^\w.\-]+/g, '_').slice(0, 120),
        size: upload.size,
        type: upload.type || 'application/octet-stream',
      };
    }
  }

  if (issues.length > 0) return { ok: false, issues };
  return { ok: true, issues: [], data: { values, attachment, formType } };
}
