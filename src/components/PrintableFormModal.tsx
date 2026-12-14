import { useEffect, useState } from 'react';
import { Download, Printer, RotateCcw, X } from 'lucide-react';
import logoImg from '../assets/qualityoil/quality-oil-logo.png';
import { COMPANY, PRINTABLE_FORMS, type FormId } from '../data/siteData';
import { downloadPdf } from '../utils/pdf';

interface PrintableFormModalProps {
  formId: FormId | null;
  onClose: () => void;
}

const TANK_SIZES = ['275', '330', '550', '1080'] as const;
const TANK_LEVELS = ['¼', '½', '¾', 'Full'] as const;
const WATER_HEAT = ['Oil', 'Gas', 'Electric'] as const;

/** 8 dot positions around the "Front of House" box matching the original Quality Oil forms */
const FILL_PIPE_DOTS = [
  { id: 'back-left', label: 'Back left', cx: 36, cy: 10 },
  { id: 'back-center', label: 'Back center', cx: 70, cy: 10 },
  { id: 'back-right', label: 'Back right', cx: 104, cy: 10 },
  { id: 'left', label: 'Left side', cx: 10, cy: 48 },
  { id: 'right', label: 'Right side', cx: 130, cy: 48 },
  { id: 'front-left', label: 'Front left', cx: 36, cy: 86 },
  { id: 'front-center', label: 'Front center', cx: 70, cy: 86 },
  { id: 'front-right', label: 'Front right', cx: 104, cy: 86 },
] as const;

function LineField({
  label,
  className = '',
  inputType = 'text',
  placeholder,
  value,
  onChange,
  ariaLabel,
}: {
  label: string;
  className?: string;
  inputType?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  ariaLabel?: string;
}) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      {label && (
        <span className="shrink-0 pb-0.5 text-[12.5px] leading-tight text-black">
          {label}
        </span>
      )}
      <input
        type={inputType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? label.replace(/:$/, '')}
        autoComplete="off"
        className="min-w-0 flex-1 border-0 border-b border-black bg-transparent px-1 pb-0.5 text-[13px] leading-tight text-black placeholder:text-neutral-300 focus:border-forest focus:bg-forest-soft/30 focus:outline-none print:bg-transparent"
      />
    </div>
  );
}

function CircleOption({
  label,
  selected,
  onToggle,
}: {
  label: string;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={`rounded-full px-2 py-0.5 text-[12.5px] leading-tight transition-colors ${
        selected
          ? 'border-[1.5px] border-black font-semibold text-black'
          : 'border border-transparent text-black hover:border-neutral-400'
      }`}
    >
      {label}
    </button>
  );
}

function FillPipeDiagram({
  selectedDots,
  onToggleDot,
}: {
  selectedDots: string[];
  onToggleDot: (id: string) => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 140 96"
        className="h-[88px] w-[132px]"
        role="group"
        aria-label="Fill pipe location diagram — click a dot to mark location"
      >
        <rect
          x="22"
          y="22"
          width="96"
          height="52"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="1.4"
        />
        <text x="70" y="39" textAnchor="middle" fontSize="8.5" fill="#000000">
          Please indicate
        </text>
        <text x="70" y="49" textAnchor="middle" fontSize="8.5" fill="#000000">
          fill pipe location
        </text>
        <text
          x="70"
          y="65"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="600"
          fill="#000000"
        >
          Front of House
        </text>

        {FILL_PIPE_DOTS.map((dot) => {
          const active = selectedDots.includes(dot.id);
          return (
            <g
              key={dot.id}
              onClick={() => onToggleDot(dot.id)}
              className="cursor-pointer"
              role="checkbox"
              aria-checked={active}
              aria-label={dot.label}
            >
              {/* Larger invisible hit area */}
              <circle cx={dot.cx} cy={dot.cy} r="9" fill="transparent" />
              {active && (
                <circle
                  cx={dot.cx}
                  cy={dot.cy}
                  r="7.5"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="1.8"
                />
              )}
              <circle cx={dot.cx} cy={dot.cy} r="3.4" fill="#000000" />
            </g>
          );
        })}
      </svg>
      <span className="no-print mt-0.5 text-[10px] text-ink-muted">
        Click dot to circle (optional)
      </span>
    </div>
  );
}

function FormFooter() {
  return (
    <div className="mt-8 border-t border-neutral-300 pt-4 text-center text-black print:mt-6">
      <p className="font-serif text-[15px] font-semibold">{COMPANY.name}</p>
      <p className="mt-0.5 text-[12px]">{COMPANY.fullAddress}</p>
      <p className="text-[12px] tabular-nums">{COMPANY.phoneDisplay}</p>
      <p className="text-[12px]">{COMPANY.website}</p>
    </div>
  );
}

export function PrintableFormModal({ formId, onClose }: PrintableFormModalProps) {
  const [fields, setFields] = useState<Record<string, string>>({});
  const [tankSize, setTankSize] = useState<string>('');
  const [tankLevel, setTankLevel] = useState<string>('');
  const [waterHeat, setWaterHeat] = useState<string>('');
  const [fillDots, setFillDots] = useState<string[]>([]);

  const meta = formId ? PRINTABLE_FORMS.find((f) => f.id === formId) ?? null : null;

  useEffect(() => {
    if (!formId) return;

    document.body.classList.add('printing-form');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('printing-form');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [formId, onClose]);

  if (!meta || !formId) return null;

  const setField = (key: string) => (val: string) =>
    setFields((prev) => ({ ...prev, [key]: val }));
  const val = (key: string) => fields[key] ?? '';

  const toggleDot = (id: string) =>
    setFillDots((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id],
    );

  const handleClear = () => {
    setFields({});
    setTankSize('');
    setTankLevel('');
    setWaterHeat('');
    setFillDots([]);
  };

  const isAuto = formId === 'auto-20day' || formId === 'auto-cc';
  const isCreditCheck = formId === 'auto-20day' || formId === 'callin-20day';
  const isApplication = formId !== 'discount-letter';

  return (
    <div
      id="print-modal-root"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      className="fixed inset-0 z-50 flex flex-col bg-black/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top sticky toolbar (hidden on print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-stone-line bg-white px-4 py-3 shadow-sm sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{meta.title}</p>
          <p className="hidden text-xs text-ink-muted sm:block">
            {isApplication
              ? 'Print blank or type below before printing — nothing is submitted online.'
              : 'Printable customer information letter — 1 page (US Letter).'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isApplication && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-line bg-ivory px-3 py-2 text-xs font-medium text-ink hover:bg-parchment"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => downloadPdf(meta.pdfUrl, meta.pdfFilename)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-line bg-white px-3 py-2 text-xs font-medium text-ink hover:border-forest/40 hover:text-forest"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Original PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-forest-hover"
          >
            <Printer className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
            Print Form
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form preview"
            className="inline-flex items-center justify-center rounded-lg border border-stone-line p-2 text-ink hover:bg-parchment"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable paper stage */}
      <div
        className="flex-1 overflow-y-auto px-3 py-6 sm:px-6 sm:py-8 print:overflow-visible print:p-0"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          id="printable-sheet"
          className="mx-auto w-full max-w-[816px] rounded-md border border-neutral-300 bg-white px-6 py-8 text-black shadow-2xl sm:px-12 sm:py-10"
        >
          {/* Header logo */}
          <div className="flex justify-center">
            <img
              src={logoImg}
              alt="Quality Oil"
              className="h-10 w-auto"
            />
          </div>

          {formId === 'discount-letter' ? (
            /* 3¢ Discount Info Letter (3centdiscount2.pdf) */
            <div className="mt-6 text-[14px] leading-relaxed text-black">
              <div className="border-b-2 border-forest pb-4 text-center">
                <h2 className="font-serif text-3xl font-bold text-black">
                  3¢ Discount For Automatic Delivery!
                </h2>
                <p className="mt-2 font-serif text-lg text-neutral-800">
                  Sign up for Automatic Delivery with a 20-Day Credit Account and receive an
                  additional 3¢ off per gallon
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <p>Dear Valued Customer,</p>
                <p>
                  We have found that many of our customers who call in for their deliveries
                  do not realize that we offer:
                </p>

                <div className="my-5 rounded-lg border border-neutral-300 bg-neutral-50 py-4 text-center font-semibold">
                  <p className="text-[15px]">Free Automatic Delivery Service</p>
                  <p className="text-[15px]">20-Day Credit Account</p>
                </div>

                <p>
                  Automatic Delivery customers with a credit-approved 20-day credit account
                  will receive the posted discount price plus an additional 3 cents off per
                  gallon regardless of delivery amount. Only customers with an approved
                  20-day credit account on Automatic Delivery are eligible for the additional
                  3 cent discount. All other oil deliveries, including those who pay with
                  credit card, will be charged the posted price.
                </p>

                <p>
                  As always, Quality Oil guarantees, as an Automatic Delivery customer, you
                  will not run out of oil. If for any reason you ever do, Quality Oil will
                  not only deliver your oil promptly, we will prime the burner at no charge.
                </p>

                <p>
                  Service for heating and air conditioning needs can be provided by Bosse
                  Heating and Air Conditioning, an independently owned service company
                  unaffiliated with Quality Oil Co. LLC. They have highly skilled licensed
                  service technicians with years of experience that can provide routine
                  maintenance, installations, and 24-hour emergency service.
                </p>

                <div className="pt-6">
                  <p>Sincerely,</p>
                  <p className="mt-2 font-medium">Your friends at Quality Oil Company</p>
                </div>
              </div>

              <FormFooter />
            </div>
          ) : (
            /* Application forms (auto-20day, auto-cc, callin-20day) */
            <div className="mt-4 text-black">
              <div className="text-center">
                <h2 className="font-sans text-[26px] font-bold leading-tight text-black">
                  {isAuto ? 'Automatic Delivery' : 'Call-In'}
                </h2>
                <p className="mt-1 font-sans text-[17px] font-bold underline underline-offset-4">
                  {formId === 'auto-20day' && '20-Day Credit with 3¢ Discount'}
                  {formId === 'auto-cc' && 'Credit Card on File'}
                  {formId === 'callin-20day' && '20-Day Credit Account'}
                </p>
                <p className="mt-1 text-[13px] text-neutral-800">
                  {formId === 'auto-cc'
                    ? 'Additional 3¢ discount does not apply when choosing to pay with credit card.'
                    : '(payable by cash or check)'}
                </p>
              </div>

              {/* Customer & Address Fields */}
              <div className="mt-7 space-y-3.5 print:mt-5 print:space-y-3">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
                  <LineField label="Last Name:" value={val('lastName')} onChange={setField('lastName')} />
                  <LineField label="First Name:" value={val('firstName')} onChange={setField('firstName')} />
                </div>

                <LineField
                  label="Delivery Address:"
                  value={val('deliveryAddr')}
                  onChange={setField('deliveryAddr')}
                />

                <div className="grid grid-cols-12 gap-3">
                  <LineField
                    label="Town:"
                    className="col-span-6"
                    value={val('deliveryTown')}
                    onChange={setField('deliveryTown')}
                  />
                  <LineField
                    label="State:"
                    className="col-span-3"
                    value={val('deliveryState')}
                    onChange={setField('deliveryState')}
                    placeholder="CT"
                  />
                  <LineField
                    label="Zip:"
                    className="col-span-3"
                    value={val('deliveryZip')}
                    onChange={setField('deliveryZip')}
                  />
                </div>

                <LineField
                  label="Billing Address:"
                  value={val('billingAddr')}
                  onChange={setField('billingAddr')}
                />

                <div className="grid grid-cols-12 gap-3">
                  <LineField
                    label="Town:"
                    className="col-span-6"
                    value={val('billingTown')}
                    onChange={setField('billingTown')}
                  />
                  <LineField
                    label="State:"
                    className="col-span-3"
                    value={val('billingState')}
                    onChange={setField('billingState')}
                  />
                  <LineField
                    label="Zip:"
                    className="col-span-3"
                    value={val('billingZip')}
                    onChange={setField('billingZip')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
                  <LineField
                    label="Telephone (best daytime):"
                    inputType="tel"
                    value={val('phoneDay')}
                    onChange={setField('phoneDay')}
                  />
                  <LineField
                    label="(alternate):"
                    inputType="tel"
                    value={val('phoneAlt')}
                    onChange={setField('phoneAlt')}
                  />
                </div>

                {/* Tank count & size */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 print:grid-cols-12">
                  <LineField
                    label="How many oil tanks do you have?"
                    className="sm:col-span-5 print:col-span-5"
                    value={val('tankCount')}
                    onChange={setField('tankCount')}
                  />
                  <div className="flex flex-wrap items-end gap-1 sm:col-span-7 print:col-span-7">
                    <span className="shrink-0 pb-0.5 text-[12.5px]">Oil tank size:</span>
                    {TANK_SIZES.map((sz) => (
                      <CircleOption
                        key={sz}
                        label={sz}
                        selected={tankSize === sz}
                        onToggle={() => setTankSize((cur) => (cur === sz ? '' : sz))}
                      />
                    ))}
                    <LineField
                      label="Other:"
                      className="min-w-[85px] flex-1"
                      value={val('tankOther')}
                      onChange={setField('tankOther')}
                    />
                  </div>
                </div>

                {/* Auto-delivery specific tank level & annual usage */}
                {isAuto && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 print:grid-cols-12">
                    <div className="flex flex-wrap items-end gap-1 sm:col-span-6 print:col-span-6">
                      <span className="shrink-0 pb-0.5 text-[12.5px]">
                        How much oil is in your tank?
                      </span>
                      {TANK_LEVELS.map((lvl) => (
                        <CircleOption
                          key={lvl}
                          label={lvl}
                          selected={tankLevel === lvl}
                          onToggle={() => setTankLevel((cur) => (cur === lvl ? '' : lvl))}
                        />
                      ))}
                    </div>
                    <LineField
                      label="Approximate gallons used per year:"
                      className="sm:col-span-6 print:col-span-6"
                      value={val('annualGallons')}
                      onChange={setField('annualGallons')}
                    />
                  </div>
                )}

                {/* Hot water / House color + Fill Pipe Diagram */}
                <div className="grid grid-cols-1 items-start gap-4 pt-1 sm:grid-cols-12 print:grid-cols-12">
                  <div className="space-y-4 sm:col-span-7 print:col-span-7">
                    {isAuto && (
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[12.5px]">
                            How do you heat your hot water?
                          </span>
                          {WATER_HEAT.map((opt) => (
                            <CircleOption
                              key={opt}
                              label={opt}
                              selected={waterHeat === opt}
                              onToggle={() =>
                                setWaterHeat((cur) => (cur === opt ? '' : opt))
                              }
                            />
                          ))}
                        </div>
                        <p className="text-[10.5px] text-neutral-600">(Please circle one)</p>
                      </div>
                    )}

                    <LineField
                      label={isAuto ? 'House Style & Color:' : 'House Color:'}
                      value={val('houseColor')}
                      onChange={setField('houseColor')}
                    />
                  </div>

                  <div className="flex justify-center sm:col-span-5 sm:justify-end print:col-span-5 print:justify-end">
                    <FillPipeDiagram selectedDots={fillDots} onToggleDot={toggleDot} />
                  </div>
                </div>
              </div>

              {/* Credit check section (20-day forms) */}
              {isCreditCheck && (
                <div className="mt-6 space-y-3.5 print:mt-4 print:space-y-3">
                  <p className="text-[13.5px] font-bold text-black">
                    Information below required for credit check:
                  </p>
                  <p className="no-print -mt-2 text-[11px] text-ink-muted">
                    Tip: For extra privacy, you may leave SSN blank here and write it in by
                    hand after printing.
                  </p>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
                    <LineField
                      label="Owner's SSN:"
                      value={val('ssn')}
                      onChange={setField('ssn')}
                    />
                    <LineField
                      label="Date of Birth:"
                      value={val('dob')}
                      onChange={setField('dob')}
                    />
                  </div>
                  <LineField
                    label="Previous address if less than 3 years:"
                    value={val('prevAddr1')}
                    onChange={setField('prevAddr1')}
                  />
                  <LineField
                    label=""
                    ariaLabel="Previous address continued"
                    value={val('prevAddr2')}
                    onChange={setField('prevAddr2')}
                  />
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
                    <LineField
                      label="Place of employment:"
                      value={val('employer')}
                      onChange={setField('employer')}
                    />
                    <LineField
                      label="Position:"
                      value={val('position')}
                      onChange={setField('position')}
                    />
                  </div>
                </div>
              )}

              {/* Credit card section (auto-cc form) */}
              {formId === 'auto-cc' && (
                <div className="mt-9 space-y-2 print:mt-8">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12 print:grid-cols-12">
                    <LineField
                      label="Card # (MasterCard, Visa, Discover accepted):"
                      className="sm:col-span-8 print:col-span-8"
                      value={val('cardNum')}
                      onChange={setField('cardNum')}
                    />
                    <LineField
                      label="Expiration date:"
                      className="sm:col-span-4 print:col-span-4"
                      value={val('cardExp')}
                      onChange={setField('cardExp')}
                    />
                  </div>
                  <p className="no-print text-[11px] text-ink-muted">
                    Tip: For extra privacy, you may leave your card number blank and write it
                    in by hand after printing.
                  </p>
                </div>
              )}

              {/* Exact Authorization Text */}
              <p className="mt-7 text-[12px] leading-relaxed text-black print:mt-5">
                {formId === 'auto-20day' &&
                  'I would like the home listed at the address above placed on Automatic Delivery. I understand that I must be credit approved for Automatic Delivery. I also understand that my account must remain in good credit standing. Furthermore, I must contact Quality Oil Co. LLC if the information provided above should change at any time.'}
                {formId === 'auto-cc' &&
                  'I would like the home listed at the address above placed on Automatic Delivery. I understand that I must be approved and have a valid credit card on file for Automatic Delivery. I also understand that my account must remain in good credit standing. Furthermore, I must contact Quality Oil Co. LLC if the information provided above should change at any time.'}
                {formId === 'callin-20day' &&
                  'I understand a credit check must be approved to be qualified for a 20-Day Credit Account. I also understand that my account must remain in good credit standing. Furthermore, I must contact Quality Oil Co. LLC if the information provided above should change at any time.'}
              </p>

              {/* Signature & Date */}
              <div className="mt-7 grid grid-cols-12 gap-4 print:mt-6">
                <div className="col-span-8 flex items-end gap-2">
                  <span className="shrink-0 pb-0.5 text-[12.5px]">Signed:</span>
                  <div className="h-5 flex-1 border-b border-black" />
                </div>
                <LineField
                  label="Date:"
                  className="col-span-4"
                  value={val('signDate')}
                  onChange={setField('signDate')}
                />
              </div>

              <FormFooter />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
