import { tintColorLight } from '@/constants/Colors';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/themContext';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tintColorLight }}>
      <AuthProvider>
        <StatusBar barStyle="light-content" />
        <ThemeProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="login" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="+not-found" />
          </Stack>
        </ThemeProvider>
      </AuthProvider>
    </SafeAreaView>
  );
}
