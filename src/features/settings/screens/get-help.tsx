import Flag01Icon from '@hugeicons/core-free-icons/Flag01Icon';
import HelpCircleIcon from '@hugeicons/core-free-icons/HelpCircleIcon';
import PencilEdit01Icon from '@hugeicons/core-free-icons/PencilEdit01Icon';
import ShieldUserIcon from '@hugeicons/core-free-icons/ShieldUserIcon';

import {
  SettingsMenu,
  type SettingsMenuItem,
} from '../components/settings-menu';

const ITEMS: SettingsMenuItem[] = [
  {
    title: 'Visit the Help Center',
    icon: HelpCircleIcon,
    href: '/settings/help-center',
  },
  {
    title: 'Get help with a safety issue',
    icon: ShieldUserIcon,
    href: '/settings/safety-issue',
  },
  {
    title: 'Report a neighborhood concern',
    icon: Flag01Icon,
    href: '/settings/neighborhood-concern',
  },
  {
    title: 'Give feedback',
    icon: PencilEdit01Icon,
    href: '/settings/feedback',
  },
];

export default function GetHelp() {
  return <SettingsMenu items={ITEMS} />;
}
