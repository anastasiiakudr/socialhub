import { Stack } from 'expo-router';
import { SocialProvider } from '@/context/SocialContext';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <SocialProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="chat/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </SocialProvider>
  );
}
