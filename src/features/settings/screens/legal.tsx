import LegalDocument01Icon from '@hugeicons/core-free-icons/LegalDocument01Icon';
import SecurityCheckIcon from '@hugeicons/core-free-icons/SecurityCheckIcon';

import {
  SettingsMenu,
  type SettingsMenuItem,
} from '../components/settings-menu';

const ITEMS: SettingsMenuItem[] = [
  {
    title: 'Terms of Service',
    icon: LegalDocument01Icon,
    href: '/settings/terms-of-service',
  },
  {
    title: 'Privacy Policy',
    icon: SecurityCheckIcon,
    href: '/settings/privacy-policy',
  },
];

export default function Legal() {
  return <SettingsMenu items={ITEMS} />;
}
