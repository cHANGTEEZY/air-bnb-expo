import { ScrollView, Text, View } from 'react-native';

import { useSession } from '@/lib/auth-client';
import { formatDate } from '@/utils/formatter';
import { getProfileNames } from '../../lib/profile';
import { ProfileAvatar } from '../profile-summary';

function Detail({ label, value }: { label: string; value?: string | null }) {
  return (
    <View className="gap-1 border-b border-separator py-4">
      <Text className="text-sm text-muted">{label}</Text>
      <Text selectable className="text-base font-medium text-foreground">
        {value || 'Not provided'}
      </Text>
    </View>
  );
}

export default function PersonalInformation() {
  const { data } = useSession();
  if (!data?.user) return null;

  const { user } = data;
  const { name, firstName, lastName, username } = getProfileNames(user);
  const joined = formatDate(user.createdAt);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 24, paddingBottom: 48 }}
    >
      <View className="flex-row items-center gap-4 pb-5">
        <ProfileAvatar name={name} image={user.image} />
        <View className="flex-1 gap-1">
          <Text selectable className="text-2xl font-semibold text-foreground">
            {name}
          </Text>
          {joined ? <Text className="text-muted">Member since {joined}</Text> : null}
        </View>
      </View>
      <Detail label="First name" value={firstName} />
      <Detail label="Last name" value={lastName} />
      <Detail label="Username" value={username} />
      <Detail label="Email address" value={user.email} />
      <Detail
        label="Email verification"
        value={user.emailVerified ? 'Verified' : 'Unverified'}
      />
    </ScrollView>
  );
}
