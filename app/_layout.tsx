import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import 'react-native-reanimated'
import { AppProviders } from '@/components/app-providers'

export default function RootLayout() {
  return (
    <AppProviders>
      <Stack>
        <Stack.Screen name="(tab)" options={{ headerShown: false }} />
        <Stack.Screen name="commitment/[id]" options={{ 
          headerShown: true,
          presentation: "modal",
          animation: "slide_from_right",
          animationDuration: 5000,
          headerTitle: "Submit Proof", 
          headerStyle: {
            backgroundColor: "#121212", // dark background
          },
          headerTintColor: "#fff", // back arrow + title color
          headerTitleStyle: {
            fontWeight: "700",
            fontSize: 24,
          },
          headerShadowVisible: false, // remove bottom border
          }} />
      </Stack>

      <StatusBar hidden={true}></StatusBar>
    </AppProviders>
  )
}
