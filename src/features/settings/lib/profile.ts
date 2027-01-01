import type { authClient } from '@/lib/auth-client';

type ProfileUser = Pick<
  typeof authClient.$Infer.Session.user,
  'name' | 'firstName' | 'lastName' | 'username' | 'displayUsername'
>;

export function getProfileNames(user: ProfileUser) {
  const name = user.name.trim();
  // Older signups stored a single name. Split it for display only.
  const [first, ...rest] = name.split(/\s+/);
  const hasSeparateNames = Boolean(user.firstName || user.lastName);
  return {
    name,
    firstName: hasSeparateNames ? user.firstName : first,
    lastName: hasSeparateNames ? user.lastName : rest.join(' '),
    username: user.displayUsername || user.username,
  };
}
