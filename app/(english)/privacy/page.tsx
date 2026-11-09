import type { Viewport } from 'next';
import { PrivacyContent } from '@/components/privacy-content';
import { localizedMetadata } from '@/lib/i18n';
export const metadata = localizedMetadata('en',true);
export const viewport: Viewport = { themeColor: '#1C2A58' };
export default function Privacy() { return <PrivacyContent locale="en" />; }
