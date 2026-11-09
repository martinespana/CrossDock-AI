import type { Viewport } from 'next';
import { DirectionRoute } from '@/components/directions/direction-route';
import { directionMetadata } from '@/components/directions/meta';

export const metadata = directionMetadata('es', 'route');
export const viewport: Viewport = { themeColor: '#1C2A58' };
export default function Page() { return <DirectionRoute locale="es" />; }
