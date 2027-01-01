import BubbleChatIcon from '@hugeicons/core-free-icons/BubbleChatIcon';

import { HostPlaceholder } from '@/features/host/host-placeholder';

export default function Messages() {
  return (
    <HostPlaceholder
      icon={BubbleChatIcon}
      title="Your inbox"
      description="Conversations with guests and booking inquiries will appear here."
    />
  );
}
