import type { Viewport } from 'next';
import { directionMetadata } from '@/components/directions/meta';
import { RouteDemo } from '@/components/directions/route-demo';

export const metadata = { ...directionMetadata('en', 'route'), title: 'Book a demo — CrossDock AI (prototype)', alternates: { canonical: '/directions/route/demo/' } };
export const viewport: Viewport = { themeColor: '#1C2A58' };
export default function Page() { return <RouteDemo locale="en" />; }
