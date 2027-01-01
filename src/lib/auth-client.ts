import { expoClient } from '@better-auth/expo/client';
import type { BetterAuthClientPlugin } from 'better-auth/client';
import { inferAdditionalFields, usernameClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import * as SecureStore from 'expo-secure-store';

import { getApiUrl } from '@/utils/env';

export const authClient = createAuthClient({
  baseURL: getApiUrl(),
  plugins: [
    usernameClient(),
    inferAdditionalFields({
      user: {
        firstName: { type: 'string', required: false },
        lastName: { type: 'string', required: false },
        hasTravellingAccount: { type: 'boolean', required: true, input: false },
      },
    }),
    // Narrow the Expo plugin signature so the session fields are still inferred.
    expoClient({
      scheme: 'airbnb',
      storagePrefix: 'airbnb',
      storage: SecureStore,
    }) as Pick<BetterAuthClientPlugin, 'getActions'> & ReturnType<typeof expoClient>,
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;

export function getCookie(): string {
  return authClient.getCookie();
}
