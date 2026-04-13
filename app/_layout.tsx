import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../src/hooks/useAuth';
import { useChild } from '../src/hooks/useChild';
import { Colors } from '../src/constants/colors';

export default function RootLayout() {
  const { session, loading: authLoading } = useAuth();
  const { child, loading: childLoading } = useChild();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (authLoading || childLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments[0] === 'onboarding';

    if (!session && !inAuthGroup) {
      // Not signed in → go to sign in
      router.replace('/(auth)/sign-in');
    } else if (session && inAuthGroup) {
      // Signed in but no child yet → onboarding
      if (!child) {
        router.replace('/onboarding');
      } else {
        router.replace('/(tabs)/');
      }
    } else if (session && !child && !inOnboarding) {
      // Signed in, has session, but no child → onboarding
      router.replace('/onboarding');
    } else if (session && child && inOnboarding) {
      // Has child, somehow on onboarding → go to app
      router.replace('/(tabs)/');
    }
  }, [session, authLoading, child, childLoading, segments]);

  return (
    <>
      <StatusBar style="dark" backgroundColor={Colors.warmCream} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
