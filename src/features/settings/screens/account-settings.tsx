import CreditCardIcon from '@hugeicons/core-free-icons/CreditCardIcon';
import Notification01Icon from '@hugeicons/core-free-icons/Notification01Icon';
import Shield01Icon from '@hugeicons/core-free-icons/Shield01Icon';
import SquareLock02Icon from '@hugeicons/core-free-icons/SquareLock02Icon';
import UserCircleIcon from '@hugeicons/core-free-icons/UserCircleIcon';

import {
  SettingsMenu,
  type SettingsMenuItem,
} from '../components/settings-menu';

const ITEMS: SettingsMenuItem[] = [
  {
    title: 'Personal information',
    icon: UserCircleIcon,
    href: '/settings/personal-information',
  },
  {
    title: 'Login and security',
    icon: SquareLock02Icon,
    href: '/settings/login-and-security',
  },
  { title: 'Privacy', icon: Shield01Icon, href: '/settings/privacy' },
  { title: 'Payments', icon: CreditCardIcon, href: '/settings/payments' },
  {
    title: 'Notifications',
    icon: Notification01Icon,
    href: '/settings/notifications',
  },
];

export default function AccountSettings() {
  return <SettingsMenu items={ITEMS} />;
}
