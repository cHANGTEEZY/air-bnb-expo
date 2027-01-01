import { expect, test } from 'bun:test';

import { signUpSchema } from '@/features/auth/schemas';
import { getProfileNames } from '@/features/settings/lib/profile';

test('profile uses the exact signup names and username casing', () => {
  const names = getProfileNames({
    name: 'Mary Jane Lee',
    firstName: 'Mary Jane',
    lastName: 'Lee',
    username: 'mary_lee',
    displayUsername: 'Mary_Lee',
  });
  expect(names.firstName).toBe('Mary Jane');
  expect(names.lastName).toBe('Lee');
  expect(names.username).toBe('Mary_Lee');
});

test('older profiles can display a single saved name without inventing a username', () => {
  const names = getProfileNames({ name: '  Sam   De Silva  ' });
  expect(names.firstName).toBe('Sam');
  expect(names.lastName).toBe('De Silva');
  expect(names.username).toBeUndefined();
  expect(getProfileNames({ name: 'Sam' }).lastName).toBe('');
});

test('signup allows a single name and validates optional usernames', () => {
  const input = {
    firstName: 'Sam',
    lastName: '',
    username: '',
    email: 'sam@example.com',
    password: 'test-password',
    confirmPassword: 'test-password',
  };
  expect(signUpSchema.safeParse(input).success).toBe(true);
  expect(signUpSchema.safeParse({ ...input, username: 'a b' }).success).toBe(false);
  expect(signUpSchema.safeParse({ ...input, username: 'sam_123' }).success).toBe(true);
});
