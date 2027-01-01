import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';

import { HostPlaceholder } from '@/features/host/host-placeholder';

export default function Calendar() {
  return (
    <HostPlaceholder
      icon={Calendar03Icon}
      title="Your hosting calendar"
      description="View reservations and manage availability for each listing here."
    />
  );
}
