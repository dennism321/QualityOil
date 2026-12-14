import { Download, FileText, Lock, Printer } from 'lucide-react';
import { COMPANY, PRINTABLE_FORMS, type FormId } from '../data/siteData';
import { downloadPdf } from '../utils/pdf';

interface PrintableFormsProps {
  onOpenForm: (id: FormId) => void;
}

const BADGE_STYLES = {
  green: 'bg-forest-soft text-forest',
  gold: 'bg-brass-soft text-brass-ink',
  neutral: 'bg-parchment text-ink',
} as const;

export function PrintableForms({ onOpenForm }: PrintableFormsProps) {
  return (
    <section id="forms" className="border-b border-stone-line bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
              Applications &amp; Documents
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Printable Forms
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Apply for Automatic Delivery or a 20-Day Credit Account using the exact forms
              from our office. Open any form to print a crisp copy (or type in your details
              before printing), or download the original PDF.
            </p>
          </div>
        </div>

        {/* 2x2 grid of all 4 official documents */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PRINTABLE_FORMS.map((form) => (
            <article
              key={form.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-line bg-ivory/60 p-6 transition-colors hover:border-forest/30 hover:bg-ivory"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-line bg-white text-forest">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${BADGE_STYLES[form.badgeTone]}`}
                  >
                    {form.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-ink">{form.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {form.description}
                </p>
                <p className="mt-3 text-xs font-medium text-ink/70">{form.details}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-line pt-4">
                <button
                  type="button"
                  onClick={() => onOpenForm(form.id)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                >
                  <Printer className="h-4 w-4 text-brass-light" aria-hidden="true" />
                  View &amp; Print
                </button>
                <button
                  type="button"
                  onClick={() => downloadPdf(form.pdfUrl, form.pdfFilename)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-forest/40 hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Original PDF
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Privacy & return instructions */}
        <div className="mt-6 flex flex-col gap-2 rounded-xl border border-stone-line bg-parchment/50 px-5 py-4 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-ink">Privacy note:</strong> For your
              security, nothing you type into a printable form is sent online. Print, sign,
              and mail or drop off your completed form at{' '}
              <span className="font-medium text-ink">{COMPANY.fullAddress}</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
