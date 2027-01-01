import { expect, mock, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';

let session;
const createTravellingAccount = mock();
mock.module('@/api', () => ({
  useSession: () => ({ data: session }),
  usersApi: { createTravellingAccount },
}));
mock.module('react-native', () => ({ View: 'div' }));
mock.module('expo-router', () => ({ useTheme: () => ({ dark: false }) }));
mock.module('@/features/settings/screens/host', () => ({
  default: () => 'Menu',
}));
mock.module('@/features/settings/screens/traveller', () => ({
  default: () => 'Profile',
}));
mock.module('@/components/fab', () => ({
  Fab: ({ text }) => <button>{text}</button>,
}));

const { AppModeContext, useAppModeState } = await import('@/hooks/use-app-mode');
const { default: Settings } = await import('@/features/settings');

function Entry() {
  const mode = useAppModeState();
  return (
    <AppModeContext value={mode}>
      {mode.showPrompt && <div>Create a travelling account?</div>}
      <Settings />
    </AppModeContext>
  );
}

test('guests can explore without a creation prompt or mode button', () => {
  session = null;
  const html = renderToStaticMarkup(<Entry />);
  expect(html).toContain('Profile');
  expect(html).not.toContain('Create a travelling account?');
  expect(html).not.toContain('<button>');
});

test('a linked user starts in travelling and can switch to hosting', () => {
  session = { user: { id: 'u1', hasTravellingAccount: true }, session: { id: 's1' } };
  const html = renderToStaticMarkup(<Entry />);
  expect(html).toContain('Profile');
  expect(html).toContain('<button>Switch to hosting</button>');
  expect(html).not.toContain('Create a travelling account?');
});

test('an older unlinked user starts in travelling while deciding whether to link', () => {
  session = { user: { id: 'u2', hasTravellingAccount: false }, session: { id: 's2' } };
  const html = renderToStaticMarkup(<Entry />);
  expect(html).toContain('Create a travelling account?');
  expect(html).toContain('Profile');
  expect(html).toContain('<button>Switch to hosting</button>');
  expect(createTravellingAccount).not.toHaveBeenCalled();
});
