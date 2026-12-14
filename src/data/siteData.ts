import pdfAuto20Day from '../assets/forms/automatic20day3cent.pdf';
import pdfAutoCard from '../assets/forms/automaticdeliveryonfile.pdf';
import pdfCallIn20Day from '../assets/forms/20daycreditcallin.pdf';
import pdfDiscountLetter from '../assets/forms/3centdiscount2.pdf';

export const COMPANY = {
  name: 'Quality Oil Co., LLC',
  shortName: 'Quality Oil',
  tagline: "Central Connecticut's Best Value Oil Company",
  founded: 2007,
  founder: 'Barry Mullins',
  phoneDisplay: '(860) 276-9932',
  phoneHref: 'tel:+18602769932',
  street: '189 Atwater Street',
  cityStateZip: 'Plantsville, CT 06479',
  fullAddress: '189 Atwater Street, Plantsville, CT 06479',
  townNote: 'Plantsville (Southington), CT',
  website: 'www.QualityOil.net',
  usdot: 'USDOT #1627593',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11937.478139785097!2d-72.89744522559067!3d41.58288776705329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7b7f8365148f3%3A0xb070b81aa047887f!2s189+Atwater+St%2C+Plantsville%2C+CT+06479!5e0!3m2!1sen!2sus!4v1536764170270',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=189+Atwater+St,+Plantsville,+CT+06479',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
    { days: 'Saturday (winter only)', time: '8:00 AM – 12:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
} as const;

export const PRICING = {
  /**
   * Fallback 150+ gallon price, used only if public/price.json can't be loaded.
   * Day-to-day price changes go in price.json on the web host, not here.
   */
  postedPerGallon: 3.7,
  minGallonsForPosted: 150,
  autoDeliveryDiscount: 0.03,
} as const;

export type ServiceTier = 'primary' | 'extended';

export interface TownInfo {
  id: string;
  name: string;
  displayName: string;
  tier: ServiceTier;
  partial?: boolean;
  note: string;
  villages?: string;
  zips: string[];
  aliases: string[];
}

export const TOWNS: TownInfo[] = [
  {
    id: 'southington',
    name: 'Southington',
    displayName: 'Southington',
    tier: 'primary',
    villages: 'Includes Plantsville, Milldale & Marion',
    note: 'Full service area — Automatic Delivery, Call-In (C.O.D.), and next-day service available.',
    zips: ['06489', '06479', '06467', '06444'],
    aliases: ['southington', 'plantsville', 'milldale', 'marion'],
  },
  {
    id: 'plainville',
    name: 'Plainville',
    displayName: 'Plainville',
    tier: 'primary',
    note: 'Full service area — Automatic Delivery, Call-In (C.O.D.), and next-day service available.',
    zips: ['06062'],
    aliases: ['plainville'],
  },
  {
    id: 'cheshire',
    name: 'Cheshire',
    displayName: 'Cheshire',
    tier: 'extended',
    note: 'Automatic Delivery only — registered customers receive scheduled deliveries. Call-in orders are not offered in this area.',
    zips: ['06410', '06408'],
    aliases: ['cheshire', 'chershire'],
  },
  {
    id: 'prospect',
    name: 'Prospect',
    displayName: 'Prospect',
    tier: 'extended',
    note: 'Automatic Delivery only — registered customers receive scheduled deliveries. Call-in orders are not offered in this area.',
    zips: ['06712'],
    aliases: ['prospect'],
  },
  {
    id: 'wolcott',
    name: 'Wolcott',
    displayName: 'Parts of Wolcott',
    tier: 'extended',
    partial: true,
    note: 'Automatic Delivery only for select parts of Wolcott. Registered customers receive scheduled deliveries — please call (860) 276-9932 to confirm your street.',
    zips: ['06716'],
    aliases: ['wolcott', 'parts of wolcott'],
  },
  {
    id: 'meriden',
    name: 'Southern Meriden',
    displayName: 'Parts of Southern Meriden',
    tier: 'extended',
    partial: true,
    note: 'Automatic Delivery only for select parts of southern Meriden (including South Meriden). Registered customers receive scheduled deliveries — please call (860) 276-9932 to confirm your street.',
    zips: ['06450', '06451'],
    aliases: ['meriden', 'south meriden', 'southern meriden', 'parts of southern meriden'],
  },
];

export type FormId = 'auto-20day' | 'auto-cc' | 'callin-20day' | 'discount-letter';

export interface PrintableFormMeta {
  id: FormId;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  badgeTone: 'green' | 'gold' | 'neutral';
  description: string;
  details: string;
  pdfUrl: string;
  pdfFilename: string;
}

export const PRINTABLE_FORMS: PrintableFormMeta[] = [
  {
    id: 'auto-20day',
    title: 'Auto Delivery — 20-Day Credit Account',
    shortTitle: 'Automatic Delivery (20-Day Credit)',
    subtitle: '20-Day Credit with 3¢ Discount (payable by cash or check)',
    badge: 'Save 3¢ / gal',
    badgeTone: 'green',
    description:
      'Enroll in scheduled Automatic Delivery with a credit-approved 20-day account and save an extra 3¢ per gallon on every delivery.',
    details: 'Payable by cash or check · Credit check required · 1 page',
    pdfUrl: pdfAuto20Day,
    pdfFilename: 'Quality-Oil-Auto-Delivery-20-Day-Credit-Application.pdf',
  },
  {
    id: 'auto-cc',
    title: 'Auto Delivery — Credit Card on File',
    shortTitle: 'Automatic Delivery (Card on File)',
    subtitle: 'Credit Card on File (VISA, MasterCard, or Discover)',
    badge: 'Auto Delivery',
    badgeTone: 'gold',
    description:
      'Enjoy convenient scheduled Automatic Delivery billed to your VISA, MasterCard, or Discover card on file at the posted price.',
    details: '3¢ discount does not apply to credit card payments · 1 page',
    pdfUrl: pdfAutoCard,
    pdfFilename: 'Quality-Oil-Auto-Delivery-Credit-Card-Application.pdf',
  },
  {
    id: 'callin-20day',
    title: 'Call-In — 20-Day Credit Account',
    shortTitle: 'Call-In (20-Day Credit)',
    subtitle: '20-Day Credit Account (payable by cash or check)',
    badge: 'Primary Area',
    badgeTone: 'neutral',
    description:
      'Order when you need oil in Southington or Plainville and pay within 20 days by cash or check once your credit application is approved.',
    details: 'Payable by cash or check · Credit check required · 1 page',
    pdfUrl: pdfCallIn20Day,
    pdfFilename: 'Quality-Oil-Call-In-20-Day-Credit-Application.pdf',
  },
  {
    id: 'discount-letter',
    title: '3¢ Discount & Auto Delivery Info Letter',
    shortTitle: '3¢ Discount Info Sheet',
    subtitle: 'Program overview & no-run-out guarantee',
    badge: 'Info Sheet',
    badgeTone: 'gold',
    description:
      'Read the full details of our free Automatic Delivery service, the 3¢/gal 20-day credit discount, and our never-run-out guarantee.',
    details: 'Printable customer notice · 1 page',
    pdfUrl: pdfDiscountLetter,
    pdfFilename: 'Quality-Oil-3-Cent-Discount-Info.pdf',
  },
];
