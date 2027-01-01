# Airbnb

An Airbnb-style stay catalog demo built with Expo SDK 59, Expo Router, React Native 0.89, HeroUI Native and Uniwind. It runs with [bundled photos](assets/stays/README.md) and fictional stays. No backend is required to explore.

## Run locally

Install dependencies with `bun install`. Use `bun run ios` or `bun run android` to build and launch a native app. Use `bun start` for Metro if a compatible build is already installed. Use `bun run web` for the browser.

To enable the optional Better Auth screens, copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to your server. The app uses the `airbnb` URL scheme and the `com.changteezy.airbnb` bundle identifiers. Access sign-in from Profile.

## Try the demo

- Search by destination, category or stay name. Filter by category and sort by price or rating.
- Tap a photo to see its details. The photo expands from the card and returns to the same card when closed. Close it to return to the same results and scroll position. Android Back also dismisses the details.
- Tap a heart to add or remove a favorite in Saved. Choose a weekend and add it to Trips. Open a planned stay to remove it.
- Switch the theme in settings → Appearance.
- Signup creates a linked travelling account automatically. Sign-in opens Explore. Older logins without a travelling account can link one from the prompt or later from Profile → Create travelling account.
- Tap your name in Profile or Menu to view your Better Auth signup details. Last name and username are optional.
- Use Profile → Switch to hosting to see Today, Calendar, Listings, Messages, and Menu. The first four are template screens. Each new session starts in travelling.

Saved stays and trips live in memory for the current app session. Prices are sample USD estimates for two nights. No reservations, payments or account synchronization are performed.

## Haptics and toasts

The helpers in [haptics.ts](src/lib/haptics.ts) trigger feedback immediately without showing a toast. Chain `.showToast()` to show the default message, or pass a `title`, `description`, and other HeroUI options such as `duration`. Toasts also work on web and devices without haptic feedback.

```ts
import { haptics } from '@/lib/haptics';

haptics.success(); // Haptic only
haptics
  .success()
  .showToast({ title: 'Added to Trips', description: 'Sunset Ridge' });
haptics.error().showToast({
  title: 'Couldn’t sign in',
  description: 'Check your email and password.',
});
haptics.info().showToast({ title: 'Trip removed', duration: 3000 });
haptics.selection(); // Haptic only
```

## Implementation

- [Tab routes](<src/app/(app)>) use native tabs and a [native stack](https://docs.expo.dev/versions/v59.0.0/sdk/router/stack/) per tab.
- [Explore](src/features/home/index.tsx) uses a virtualized grid, Expo Router search and an Expo UI sort menu on mobile. Web uses an inline search field and sort control. Explore-only pieces live in [home components](src/features/home/components).
- [Stay details](src/features/home/stay-details.tsx) use a [React Native Modal](https://reactnative.dev/docs/0.89/modal) controlled by selection state in the grid. The photo expands from the tapped card with Reanimated and reverses on close. No detail route is pushed.
- [Theme and layout](DESIGN.md) cover the shared design tokens and platform conventions.

Run `bun run lint` and `npx tsc --noEmit` for static checks.
