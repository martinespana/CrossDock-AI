import type { Viewport } from 'next';
import { RouteDemo } from '@/components/directions/route-demo';
import { localizedMetadata } from '@/lib/i18n';

export const metadata = localizedMetadata('en', 'demo');
export const viewport: Viewport = { themeColor: '#1C2A58' };
export default function Demo() { return <RouteDemo locale="en" />; }
