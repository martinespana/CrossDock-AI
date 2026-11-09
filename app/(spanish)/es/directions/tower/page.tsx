import { DirectionTower } from '@/components/directions/direction-tower';
import { directionMetadata } from '@/components/directions/meta';

export const metadata = directionMetadata('es', 'tower');
export default function Page() { return <DirectionTower locale="es" />; }
