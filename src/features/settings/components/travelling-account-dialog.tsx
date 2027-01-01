import { Button } from 'heroui-native/button';
import { Dialog } from 'heroui-native/dialog';
import { Text, View } from 'react-native';

import { useAppMode } from '@/hooks/use-app-mode';

export function TravellingAccountDialog() {
  const {
    isHost,
    showPrompt,
    isCreating,
    creationFailed,
    confirmCreation,
    cancelCreation,
  } = useAppMode();

  return (
    <Dialog isOpen={showPrompt} onOpenChange={open => !open && cancelCreation()}>
      <Dialog.Portal>
        <Dialog.Overlay isCloseOnPress={!isCreating} />
        <Dialog.Content className="gap-4">
          <Dialog.Title>Create a travelling account?</Dialog.Title>
          <Dialog.Description>
            Use your existing login to create a travelling account. You can
            switch between travelling and hosting from Settings.
          </Dialog.Description>
          {creationFailed && (
            <Text accessibilityRole="alert" className="text-danger">
              We couldn’t create your travelling account. Please try again.
            </Text>
          )}
          <View className="gap-2">
            <Button isDisabled={isCreating} onPress={confirmCreation}>
              <Button.Label>
                {isCreating ? 'Creating…' : isHost ? 'Create and switch' : 'Create account'}
              </Button.Label>
            </Button>
            <Button
              variant="secondary"
              isDisabled={isCreating}
              onPress={cancelCreation}
            >
              <Button.Label>Not now</Button.Label>
            </Button>
          </View>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
