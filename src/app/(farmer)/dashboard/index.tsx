import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function DashboardScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Farmer Dashboard</Text>
      <Text style={{ fontSize: 16 }}>Welcome to your farm dashboard</Text>
    </View>
  );
}
