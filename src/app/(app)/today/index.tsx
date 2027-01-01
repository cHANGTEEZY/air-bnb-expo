import Sun03Icon from '@hugeicons/core-free-icons/Sun03Icon';

import { HostPlaceholder } from '@/features/host/host-placeholder';

export default function Today() {
  return (
    <HostPlaceholder
      icon={Sun03Icon}
      title="Your day at a glance"
      description="Upcoming check-ins, check-outs, and hosting tasks will appear here."
    />
  );
}
