import { Redirect, router, useLocalSearchParams } from 'expo-router';

import { StayDetails } from '@/features/home/stay-details';
import { stays } from '@/features/home/stays';

export function generateStaticParams() {
  return stays.map(({ id }) => ({ id }));
}

function closeDetails() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export default function StayScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const stay = stays.find(item => item.id === id);

  if (!stay) return <Redirect href="/" />;

  return <StayDetails key={stay.id} stay={stay} onClose={closeDetails} />;
}
