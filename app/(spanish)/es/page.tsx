import type { Viewport } from 'next';
import { DirectionRoute } from '@/components/directions/direction-route';

export const viewport: Viewport = { themeColor: '#1C2A58' };
export default function Home() { return <DirectionRoute locale="es" />; }
