import { DefaultTheme, ThemeProvider } from "@react-navigation/native"
import { Stack, useRouter, useSegments } from "expo-router"
import { StatusBar } from "expo-status-bar"
import React from "react"
import { ActivityIndicator, View } from "react-native"
import "react-native-reanimated"

import { Colors } from "@/constants/theme"
import { AuthProvider, useAuth } from "@/providers/auth-provider"

export const unstable_settings = {
  anchor: "(tabs)"
}

function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const segments = useSegments()
  const { token, isHydrating } = useAuth()

  const inAuthGroup = segments[0] === "(auth)"

  React.useEffect(() => {
    if (isHydrating) return

    if (!token && !inAuthGroup) {
      router.replace("/login")
    } else if (token && inAuthGroup) {
      router.replace("/(tabs)")
    }
  }, [token, isHydrating, inAuthGroup, segments, router])

  if (isHydrating) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    )
  }

  return children
}

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <AuthProvider>
        <AuthGate>
          <Stack
            screenOptions={{
              headerShown: false // ✅ hides "(auth)/login"
            }}
          >
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          </Stack>
        </AuthGate>
      </AuthProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  )
}
