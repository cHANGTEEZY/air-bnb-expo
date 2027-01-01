import { router } from 'expo-router';
import { Avatar } from 'heroui-native/avatar';
import { Pressable, Text, View } from 'react-native';

import { useSession } from '@/lib/auth-client';
import { getProfileNames } from '../lib/profile';

export function ProfileAvatar({ name, image }: { name: string; image?: string | null }) {
  return (
    <Avatar size="lg" className="size-20 bg-accent">
      {image ? <Avatar.Image source={{ uri: image }} /> : null}
      <Avatar.Fallback
        classNames={{ text: 'text-2xl font-bold text-accent-foreground' }}
      >
        {Array.from(name)[0]?.toUpperCase() || '?'}
      </Avatar.Fallback>
    </Avatar>
  );
}

export function ProfileSummary({ detail }: { detail?: string }) {
  const { data } = useSession();
  const user = data?.user;
  const names = user && getProfileNames(user);
  const name = names?.name || 'Guest';

  return (
    <Pressable
      disabled={!user}
      accessibilityRole={user ? 'link' : undefined}
      accessibilityHint={user ? 'Opens personal information' : undefined}
      onPress={() => router.push('/settings/personal-information')}
      className="flex-row items-center gap-4 active:opacity-70"
    >
      <ProfileAvatar name={name} image={user?.image} />
      <View className="flex-1 gap-1">
        <Text className="text-2xl font-semibold text-foreground">{name}</Text>
        {names?.username && (
          <Text className="font-medium text-foreground">@{names.username}</Text>
        )}
        <Text className="text-muted">{user?.email || 'Exploring with Airbnb'}</Text>
        {user && detail ? <Text className="text-muted">{detail}</Text> : null}
      </View>
    </Pressable>
  );
}
