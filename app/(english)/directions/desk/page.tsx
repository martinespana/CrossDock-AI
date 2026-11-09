import { DirectionDesk } from '@/components/directions/direction-desk';
import { directionMetadata } from '@/components/directions/meta';

export const metadata = directionMetadata('en', 'desk');
export default function Page() { return <DirectionDesk locale="en" />; }
