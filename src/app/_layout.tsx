import { View } from 'react-native';
import { Stack, Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <Stack>
        <Slot />
      </Stack>
    </View>
  );
}
