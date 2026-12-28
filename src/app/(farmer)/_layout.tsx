import { Tabs, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FarmerLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Tabs>
        <Tabs.Screen name="dashboard" options={{ title: 'Dashboard' }} />
      </Tabs>
    </SafeAreaView>
  );
}
