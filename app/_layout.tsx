import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../src/hooks/useAuth';
import { Colors } from '../src/constants/colors';

export default function RootLayout() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // Not signed in — redirect to sign in
      router.replace('/(auth)/sign-in');
    } else if (session && inAuthGroup) {
      // Signed in — redirect to main app
      router.replace('/(tabs)/');
    }
  }, [session, loading, segments]);

  return (
    <>
      <StatusBar style="dark" backgroundColor={Colors.warmCream} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
