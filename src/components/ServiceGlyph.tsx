import {
  BarChart3,
  CalendarCheck,
  CloudCog,
  Globe,
  Megaphone,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Webhook,
} from 'lucide-react';
import type { ServiceRouteId } from '../types/app';

interface ServiceGlyphProps {
  id: ServiceRouteId;
  className?: string;
}

export function ServiceGlyph({ id, className = 'w-6 h-6' }: ServiceGlyphProps) {
  switch (id) {
    case 'webora':
      return <Globe className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'shega-dev':
      return <Webhook className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-fiskalizimi':
      return <ReceiptText className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-media':
      return <Megaphone className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-cloud-ai':
      return <CloudCog className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-mobile':
      return <Smartphone className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-booking':
      return <CalendarCheck className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-crm':
      return <BarChart3 className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'apex-cyber':
      return <ShieldCheck className={className} strokeWidth={1.85} aria-hidden="true" />;
  }
}
