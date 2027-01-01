import Home01Icon from '@hugeicons/core-free-icons/Home01Icon';

import { HostPlaceholder } from '@/features/host/host-placeholder';

export default function Listings() {
  return (
    <HostPlaceholder
      icon={Home01Icon}
      title="Your listings"
      description="Your homes, listing details, and publishing status will appear here."
    />
  );
}
