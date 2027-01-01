import { useAppMode } from '@/hooks/use-app-mode';

import HostMenu from './screens/host';
import TravellerProfile from './screens/traveller';

export default function Settings() {
  const { isHost } = useAppMode();

  return isHost ? <HostMenu /> : <TravellerProfile />;
}
