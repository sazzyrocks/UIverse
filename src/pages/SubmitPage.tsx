import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  CircleNotch,
  FileCode,
  Info,
} from '@phosphor-icons/react';
import { BuildReveal } from '../components/build/BuildReveal';
import { PageBanner } from '../components/layout/PageBanner';
import { useToast } from '../components/layout/Toast';
import { COMPONENT_CATEGORIES } from '../data/uiverseData';
import { cn } from '../lib/utils';

const SUBMISSION_CATEGORIES = [
  ...COMPONENT_CATEGORIES.filter((cat) => cat.id !== 'all').map((cat) => ({
    value: cat.id,
    label: `Component — ${cat.label}`,
  })),
  { value: 'template', label: 'Page template' },
  { value: 'motion', label: 'Motion preset' },
  { value: 'guide', label: 'Field guide' },
];

interface FormValues {
  patternName: string;
  category: string;
  authorName: string;
  email: string;
  description: string;
  snippetOrUrl: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmissionReceipt extends FormValues {
  referenceId: string;
  submittedAt: string;
  categoryLabel: string;
}

const INITIAL_VALUES: FormValues = {
  patternName: '',
  category: 'actions',
  authorName: '',
  email: '',
  description: '',
  snippetOrUrl: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.patternName.trim().length < 3) {
    errors.patternName = 'Enter a pattern name of at least 3 characters.';
  }

  if (!values.category) {
    errors.category = 'Choose a category for this submission.';
  }

  if (values.authorName.trim().length < 2) {
    errors.authorName = 'Enter your name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address or leave this field blank.';
  }

  const descLen = values.description.trim().length;
  if (descLen < 16) {
    errors.description = 'Add a short summary of at least 16 characters.';
  } else if (descLen > 240) {
    errors.description = 'Keep the summary under 240 characters.';
  }

  if (values.snippetOrUrl.trim().length < 10) {
    errors.snippetOrUrl = 'Paste a code snippet or a repository URL.';
  }

  return errors;
}

export function SubmitPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const submitTimerRef = useRef<number | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof FormValues>(key: K, nextValue: FormValues[K]) => {
    const nextValues = { ...values, [key]: nextValue };
    setValues(nextValues);
    if (hasSubmittedOnce) {
      setErrors(validateForm(nextValues));
    } else if (errors[key]) {
      const nextErrors = { ...errors };
      delete nextErrors[key];
      setErrors(nextErrors);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmittedOnce(true);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast('Please check the highlighted fields', 'error');
      return;
    }

    setIsSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      const categoryLabel =
        SUBMISSION_CATEGORIES.find((item) => item.value === values.category)?.label ??
        values.category;
      const now = new Date();
      const refNum = String(now.getTime()).slice(-5);

      setReceipt({
        ...values,
        patternName: values.patternName.trim(),
        authorName: values.authorName.trim(),
        email: values.email.trim(),
        description: values.description.trim(),
        snippetOrUrl: values.snippetOrUrl.trim(),
        categoryLabel,
        referenceId: `UIV-${refNum}`,
        submittedAt: now.toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        }),
      });
      setIsSubmitting(false);
      showToast('Preview receipt generated locally', 'success');
      submitTimerRef.current = null;
    }, 520);
  };

  const handleSubmitAnother = () => {
    setReceipt(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmittedOnce(false);
  };

  const descriptionLength = values.description.length;

  return (
    <div className="studio-container space-y-8 py-8 sm:space-y-10 sm:py-10">
      <PageBanner
        title="Submit UI"
        subtitle="Propose a component, page blueprint, motion curve, or engineering guide for the local studio index. Every field validates directly inline before generating a preview receipt."
        pastelVar="var(--pastel-sky)"
        countLabel="Local preview form"
      />

      <section data-section="">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <aside className="space-y-5 lg:col-span-4">
            <BuildReveal
              as="div"
              agent="Audit"
              log="listed submission checklist"
              tone="sky"
              className="rounded-[20px]"
            >
              <div className="paper-card p-6">
                <div className="flex items-center gap-2 text-[var(--ink-primary)]">
                  <FileCode size={18} aria-hidden="true" />
                  <h2 className="font-display text-[1.6rem] leading-tight">
                    Submission guidelines
                  </h2>
                </div>

                <ul className="mt-4 space-y-3 font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                  <li className="border-b border-[var(--border-hairline)] pb-3">
                    <strong className="font-medium text-[var(--ink-primary)]">
                      Warm-paper compatible:
                    </strong>{' '}
                    use hairline borders and espresso ink rather than pure black or heavy shadows.
                  </li>
                  <li className="border-b border-[var(--border-hairline)] pb-3">
                    <strong className="font-medium text-[var(--ink-primary)]">
                      Compositor-only motion:
                    </strong>{' '}
                    animate transform and opacity only, with a reduced-motion fallback.
                  </li>
                  <li className="border-b border-[var(--border-hairline)] pb-3">
                    <strong className="font-medium text-[var(--ink-primary)]">
                      Keyboard accessible:
                    </strong>{' '}
                    preserve visible focus rings, proper labels, and Escape dismissal on overlays.
                  </li>
                  <li>
                    <strong className="font-medium text-[var(--ink-primary)]">
                      Self-contained markup:
                    </strong>{' '}
                    keep examples concise with React, TypeScript, and Tailwind v4 utilities.
                  </li>
                </ul>
              </div>
            </BuildReveal>

            <BuildReveal
              as="div"
              agent="Token"
              log="added local preview notice"
              tone="sky"
              className="rounded-2xl"
            >
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--accent-soft)]/70 p-5">
                <div className="flex items-start gap-2.5">
                  <Info
                    size={17}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-sans text-[13px] font-medium text-[var(--ink-primary)]">
                      Local preview mode
                    </p>
                    <p className="mt-1 font-sans text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      This studio runs without a backend server. Submitting builds a local confirmation receipt in memory so you can inspect the complete flow without transmitting data.
                    </p>
                  </div>
                </div>
              </div>
            </BuildReveal>
          </aside>

          <BuildReveal
            as="div"
            agent="Pulse"
            log="wired client-side validation"
            tone="sky"
            className="rounded-[20px] lg:col-span-8"
          >
            <div className="paper-card p-6 sm:p-8">
            {receipt ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      size={26}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[var(--status-success-ink)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-display text-[2rem] leading-tight text-[var(--ink-primary)]">
                        Submission receipt ready
                      </h2>
                      <p className="mt-1 font-sans text-[14px] text-[var(--ink-secondary)]">
                        Saved locally in this browser preview. No backend request was made.
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center self-start rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-[12px] font-medium text-[var(--ink-primary)] tabular-nums">
                    {receipt.referenceId}
                  </span>
                </div>

                <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-sans text-[12px] text-[var(--ink-muted)]">
                      Pattern name
                    </dt>
                    <dd className="mt-1 font-sans text-[14px] font-medium text-[var(--ink-primary)]">
                      {receipt.patternName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[12px] text-[var(--ink-muted)]">
                      Category
                    </dt>
                    <dd className="mt-1 font-sans text-[14px] font-medium text-[var(--ink-primary)]">
                      {receipt.categoryLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[12px] text-[var(--ink-muted)]">
                      Submitted by
                    </dt>
                    <dd className="mt-1 font-sans text-[14px] font-medium text-[var(--ink-primary)]">
                      {receipt.authorName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[12px] text-[var(--ink-muted)]">
                      Timestamp
                    </dt>
                    <dd className="mt-1 font-mono text-[12px] text-[var(--ink-primary)] tabular-nums">
                      {receipt.submittedAt}
                    </dd>
                  </div>
                  {receipt.email && (
                    <div className="sm:col-span-2">
                      <dt className="font-sans text-[12px] text-[var(--ink-muted)]">
                        Contact email
                      </dt>
                      <dd className="mt-1 font-sans text-[14px] text-[var(--ink-primary)]">
                        {receipt.email}
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="font-sans text-[12px] text-[var(--ink-muted)]">
                      Short description
                    </dt>
                    <dd className="mt-1 font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                      {receipt.description}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="mb-1.5 font-sans text-[12px] text-[var(--ink-muted)]">
                      Snippet or repository URL
                    </dt>
                    <dd className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                      <pre className="code-scroll overflow-x-auto font-mono text-[12px] leading-relaxed text-[var(--ink-primary)]">
                        <code>{receipt.snippetOrUrl}</code>
                      </pre>
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  <button
                    type="button"
                    onClick={handleSubmitAnother}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 font-sans text-[14px] font-medium text-white transition-[transform,opacity] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                  >
                    Submit another
                  </button>
                  <Link
                    to="/components"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-sans text-[14px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98]"
                  >
                    <span>Browse components</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-[var(--border-hairline)] pb-4">
                  <h2 className="font-display text-[1.85rem] leading-tight text-[var(--ink-primary)]">
                    Pattern details
                  </h2>
                  <p className="mt-1 font-sans text-[13px] text-[var(--ink-secondary)]">
                    Fields marked with an asterisk are required to generate your preview receipt.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="submit-pattern-name"
                      className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                    >
                      Component / pattern name *
                    </label>
                    <input
                      id="submit-pattern-name"
                      type="text"
                      value={values.patternName}
                      onChange={(e) => updateField('patternName', e.target.value)}
                      placeholder="e.g. Range Stepper Control"
                      aria-invalid={Boolean(errors.patternName)}
                      aria-describedby={
                        errors.patternName
                          ? 'submit-pattern-name-error'
                          : 'submit-pattern-name-help'
                      }
                      className={cn(
                        'min-h-[42px] w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 font-sans text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:bg-[var(--bg-surface)]',
                        errors.patternName
                          ? 'border-[var(--status-error-ink)]'
                          : 'border-[var(--border-hairline)] focus-visible:border-[var(--accent)]'
                      )}
                    />
                    {errors.patternName ? (
                      <p
                        id="submit-pattern-name-error"
                        role="alert"
                        className="font-sans text-[12px] text-[var(--status-error-ink)]"
                      >
                        {errors.patternName}
                      </p>
                    ) : (
                      <p
                        id="submit-pattern-name-help"
                        className="font-sans text-[12px] text-[var(--ink-muted)]"
                      >
                        Use a concise, descriptive title in title case.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="submit-category"
                      className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                    >
                      Category *
                    </label>
                    <select
                      id="submit-category"
                      value={values.category}
                      onChange={(e) => updateField('category', e.target.value)}
                      aria-invalid={Boolean(errors.category)}
                      aria-describedby={
                        errors.category ? 'submit-category-error' : 'submit-category-help'
                      }
                      className={cn(
                        'min-h-[42px] w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 font-sans text-[14px] text-[var(--ink-primary)] focus-visible:bg-[var(--bg-surface)]',
                        errors.category
                          ? 'border-[var(--status-error-ink)]'
                          : 'border-[var(--border-hairline)] focus-visible:border-[var(--accent)]'
                      )}
                    >
                      {SUBMISSION_CATEGORIES.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.category ? (
                      <p
                        id="submit-category-error"
                        role="alert"
                        className="font-sans text-[12px] text-[var(--status-error-ink)]"
                      >
                        {errors.category}
                      </p>
                    ) : (
                      <p
                        id="submit-category-help"
                        className="font-sans text-[12px] text-[var(--ink-muted)]"
                      >
                        Pick the closest studio wing for indexing.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="submit-author-name"
                      className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                    >
                      Your name *
                    </label>
                    <input
                      id="submit-author-name"
                      type="text"
                      value={values.authorName}
                      onChange={(e) => updateField('authorName', e.target.value)}
                      placeholder="e.g. Ananya Rao"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.authorName)}
                      aria-describedby={
                        errors.authorName
                          ? 'submit-author-name-error'
                          : 'submit-author-name-help'
                      }
                      className={cn(
                        'min-h-[42px] w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 font-sans text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:bg-[var(--bg-surface)]',
                        errors.authorName
                          ? 'border-[var(--status-error-ink)]'
                          : 'border-[var(--border-hairline)] focus-visible:border-[var(--accent)]'
                      )}
                    />
                    {errors.authorName ? (
                      <p
                        id="submit-author-name-error"
                        role="alert"
                        className="font-sans text-[12px] text-[var(--status-error-ink)]"
                      >
                        {errors.authorName}
                      </p>
                    ) : (
                      <p
                        id="submit-author-name-help"
                        className="font-sans text-[12px] text-[var(--ink-muted)]"
                      >
                        Credited on the receipt card.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="submit-email"
                      className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                    >
                      Email (optional)
                    </label>
                    <input
                      id="submit-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@domain.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'submit-email-error' : 'submit-email-help'
                      }
                      className={cn(
                        'min-h-[42px] w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 font-sans text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:bg-[var(--bg-surface)]',
                        errors.email
                          ? 'border-[var(--status-error-ink)]'
                          : 'border-[var(--border-hairline)] focus-visible:border-[var(--accent)]'
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="submit-email-error"
                        role="alert"
                        className="font-sans text-[12px] text-[var(--status-error-ink)]"
                      >
                        {errors.email}
                      </p>
                    ) : (
                      <p
                        id="submit-email-help"
                        className="font-sans text-[12px] text-[var(--ink-muted)]"
                      >
                        Validated locally; never sent anywhere.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="submit-description"
                      className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                    >
                      Short description *
                    </label>
                    <span
                      className={cn(
                        'font-mono text-[11px] tabular-nums',
                        descriptionLength > 240
                          ? 'text-[var(--status-error-ink)]'
                          : 'text-[var(--ink-muted)]'
                      )}
                    >
                      {descriptionLength}/240
                    </span>
                  </div>
                  <textarea
                    id="submit-description"
                    rows={3}
                    value={values.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Explain what the pattern solves and when designers or engineers should reach for it."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description
                        ? 'submit-description-error'
                        : 'submit-description-help'
                    }
                    className={cn(
                      'w-full resize-y rounded-lg border bg-[var(--bg-canvas)] px-3.5 py-2.5 font-sans text-[14px] leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:bg-[var(--bg-surface)]',
                      errors.description
                        ? 'border-[var(--status-error-ink)]'
                        : 'border-[var(--border-hairline)] focus-visible:border-[var(--accent)]'
                    )}
                  />
                  {errors.description ? (
                    <p
                      id="submit-description-error"
                      role="alert"
                      className="font-sans text-[12px] text-[var(--status-error-ink)]"
                    >
                      {errors.description}
                    </p>
                  ) : (
                    <p
                      id="submit-description-help"
                      className="font-sans text-[12px] text-[var(--ink-muted)]"
                    >
                      One or two concise sentences (16 to 240 characters).
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="submit-snippet"
                    className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                  >
                    Snippet / repository URL or code *
                  </label>
                  <textarea
                    id="submit-snippet"
                    rows={5}
                    value={values.snippetOrUrl}
                    onChange={(e) => updateField('snippetOrUrl', e.target.value)}
                    placeholder="https://github.com/org/repo or paste your React / Tailwind snippet directly"
                    aria-invalid={Boolean(errors.snippetOrUrl)}
                    aria-describedby={
                      errors.snippetOrUrl ? 'submit-snippet-error' : 'submit-snippet-help'
                    }
                    className={cn(
                      'code-scroll w-full resize-y rounded-lg border bg-[var(--bg-canvas)] px-3.5 py-2.5 font-mono text-[13px] leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:bg-[var(--bg-surface)]',
                      errors.snippetOrUrl
                        ? 'border-[var(--status-error-ink)]'
                        : 'border-[var(--border-hairline)] focus-visible:border-[var(--accent)]'
                    )}
                  />
                  {errors.snippetOrUrl ? (
                    <p
                      id="submit-snippet-error"
                      role="alert"
                      className="font-sans text-[12px] text-[var(--status-error-ink)]"
                    >
                      {errors.snippetOrUrl}
                    </p>
                  ) : (
                    <p
                      id="submit-snippet-help"
                      className="font-sans text-[12px] text-[var(--ink-muted)]"
                    >
                      Paste freely — links, JSX snippets, or CSS variable blocks are all accepted.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                  <p className="font-sans text-[12px] text-[var(--ink-muted)]">
                    Local preview only, no external submission.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[42px] min-w-[168px] items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2 font-sans text-[14px] font-medium text-white transition-[transform,opacity] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <CircleNotch
                          size={16}
                          className="animate-spin"
                          aria-hidden="true"
                        />
                        <span>Creating receipt...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit preview</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
            </div>
          </BuildReveal>
        </div>
      </section>
    </div>
  );
}

export default SubmitPage;
