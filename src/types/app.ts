export type LangCode = 'sq' | 'en' | 'de' | 'it' | 'fr' | 'es';

export type ThemeMode = 'light' | 'dark';

export type ServiceRouteId =
  | 'webora'
  | 'shega-dev'
  | 'apex-fiskalizimi'
  | 'apex-media'
  | 'apex-cloud-ai'
  | 'apex-mobile'
  | 'apex-booking'
  | 'apex-crm'
  | 'apex-cyber';

export type PageId = 'home' | ServiceRouteId | 'pricing' | 'contact';

export interface LanguageOption {
  code: LangCode;
  label: string;
  short: string;
  native: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'sq', label: 'Shqip', short: 'SQ', native: 'Shqip' },
  { code: 'en', label: 'English', short: 'EN', native: 'English' },
  { code: 'de', label: 'Deutsch', short: 'DE', native: 'Deutsch' },
  { code: 'it', label: 'Italiano', short: 'IT', native: 'Italiano' },
  { code: 'fr', label: 'Français', short: 'FR', native: 'Français' },
  { code: 'es', label: 'Español', short: 'ES', native: 'Español' },
];

export const HERO_IMAGE = '/src/assets/images/apex_hero_ecosystem_1798079584685.jpg';
export const MOBILE_IMAGE = '/src/assets/images/apex_mobile_showcase_1798079586088.jpg';
export const CLOUD_IMAGE = '/src/assets/images/apex_cloud_infrastructure_1798079586581.jpg';

export interface ServiceMeta {
  id: ServiceRouteId;
  accent: string;
  gradient: string;
  softBg: string;
  darkSoftBg: string;
  monthlyBase: number;
  oneTimeBase: number;
  category: 'build' | 'commerce' | 'growth' | 'ops';
}

export const SERVICE_META: ServiceMeta[] = [
  {
    id: 'webora',
    accent: '#7c3aed',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 55%, #d946ef 100%)',
    softBg: '#f5f0ff',
    darkSoftBg: 'rgba(124, 58, 237, 0.14)',
    monthlyBase: 190,
    oneTimeBase: 1800,
    category: 'build',
  },
  {
    id: 'shega-dev',
    accent: '#d946ef',
    gradient: 'linear-gradient(135deg, #d946ef 0%, #7c3aed 60%, #6366f1 100%)',
    softBg: '#fdf4ff',
    darkSoftBg: 'rgba(217, 70, 239, 0.14)',
    monthlyBase: 280,
    oneTimeBase: 2400,
    category: 'build',
  },
  {
    id: 'apex-fiskalizimi',
    accent: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 60%, #d946ef 100%)',
    softBg: '#eef2ff',
    darkSoftBg: 'rgba(99, 102, 241, 0.16)',
    monthlyBase: 49,
    oneTimeBase: 390,
    category: 'commerce',
  },
  {
    id: 'apex-media',
    accent: '#9333ea',
    gradient: 'linear-gradient(135deg, #9333ea 0%, #d946ef 55%, #7c3aed 100%)',
    softBg: '#f5f0ff',
    darkSoftBg: 'rgba(147, 51, 234, 0.14)',
    monthlyBase: 890,
    oneTimeBase: 650,
    category: 'growth',
  },
  {
    id: 'apex-cloud-ai',
    accent: '#4f46e5',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #a855f7 100%)',
    softBg: '#eef2ff',
    darkSoftBg: 'rgba(79, 70, 229, 0.16)',
    monthlyBase: 540,
    oneTimeBase: 3200,
    category: 'ops',
  },
  {
    id: 'apex-mobile',
    accent: '#c026d3',
    gradient: 'linear-gradient(135deg, #c026d3 0%, #7c3aed 55%, #6366f1 100%)',
    softBg: '#fdf4ff',
    darkSoftBg: 'rgba(192, 38, 211, 0.14)',
    monthlyBase: 350,
    oneTimeBase: 4200,
    category: 'build',
  },
  {
    id: 'apex-booking',
    accent: '#7c3aed',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 50%, #ec4899 100%)',
    softBg: '#f5f0ff',
    darkSoftBg: 'rgba(124, 58, 237, 0.14)',
    monthlyBase: 79,
    oneTimeBase: 950,
    category: 'commerce',
  },
  {
    id: 'apex-crm',
    accent: '#6366f1',
    gradient: 'linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #a855f7 100%)',
    softBg: '#eef2ff',
    darkSoftBg: 'rgba(99, 102, 241, 0.16)',
    monthlyBase: 149,
    oneTimeBase: 1500,
    category: 'growth',
  },
  {
    id: 'apex-cyber',
    accent: '#9333ea',
    gradient: 'linear-gradient(135deg, #581c87 0%, #7c3aed 55%, #d946ef 100%)',
    softBg: '#f5f0ff',
    darkSoftBg: 'rgba(147, 51, 234, 0.14)',
    monthlyBase: 220,
    oneTimeBase: 1200,
    category: 'ops',
  },
];
