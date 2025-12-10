import { useRouter } from "expo-router"
import React, { useMemo, useState } from "react"
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View
} from "react-native"

import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"
import { Colors, Fonts } from "@/constants/theme"
import { useAuth } from "@/providers/auth-provider"

export default function LoginScreen() {
  const router = useRouter()
  const { login, status, error: serverError } = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [localError, setLocalError] = useState("")

  const error = localError || serverError
  const isBusy = status === "loading"

  const disabled = useMemo(
    () => isBusy || !username.trim() || !password.trim(),
    [username, password, isBusy]
  )

  const handleSubmit = async () => {
    setLocalError("")
    if (!username.trim() || !password.trim()) {
      setLocalError("Please enter both username and password.")
      return
    }

    try {
      await login(username.trim(), password)
      router.replace("/(tabs)")
    } catch (err) {
      console.log(err)
      setLocalError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again."
      )
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedText type="title" style={styles.pageTitle}>
          Log In
        </ThemedText>

        <ThemedView style={styles.card}>
          <View style={styles.header}>
            <ThemedText type="defaultSemiBold" style={styles.title}>
              Welcome back
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Sign in to keep paving your path to college admissions success.
            </ThemedText>
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Username</ThemedText>
            <TextInput
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="your username"
              placeholderTextColor="#98A2B3"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Password</ThemedText>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Enter your password"
              placeholderTextColor="#98A2B3"
              style={styles.input}
            />
          </View>

          <Pressable style={styles.helpLink}>
            <ThemedText type="link">Forgot your password?</ThemedText>
          </Pressable>

          {error ? (
            <View style={styles.errorBox}>
              <ThemedText style={styles.errorText}>{error}</ThemedText>
            </View>
          ) : null}

          <Pressable
            onPress={handleSubmit}
            disabled={disabled}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && !disabled ? styles.primaryButtonPressed : null,
              disabled ? styles.primaryButtonDisabled : null
            ]}
          >
            {isBusy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText
                type="defaultSemiBold"
                style={styles.primaryButtonText}
              >
                Login
              </ThemedText>
            )}
          </Pressable>

          <Pressable style={styles.oauthButton}>
            <ThemedText type="defaultSemiBold" style={styles.oauthText}>
              Log in with Google
            </ThemedText>
          </Pressable>

          <View style={styles.footer}>
            <ThemedText>Don&apos;t have an account?</ThemedText>
            <Pressable
              onPress={() => router.replace("/register")}
              style={styles.link}
            >
              <ThemedText type="link">Register here</ThemedText>
            </Pressable>
          </View>
        </ThemedView>

        <Pressable style={styles.supportLink}>
          <ThemedText type="link">Need help?</ThemedText>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    gap: 12
  },
  pageTitle: {
    textAlign: "center",
    marginBottom: 12,
    color: "#3f4759"
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 22,
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 5
  },
  header: {
    gap: 6
  },
  title: {
    fontFamily: Fonts.rounded,
    color: Colors.light.text,
    fontSize: 18
  },
  subtitle: {
    color: "#475467",
    lineHeight: 20
  },
  field: {
    gap: 6
  },
  input: {
    borderWidth: 1,
    borderColor: "#E4E7EC",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.light.text,
    backgroundColor: "#F8FAFC"
  },
  helpLink: {
    alignSelf: "flex-start",
    paddingVertical: 2
  },
  primaryButton: {
    backgroundColor: Colors.light.tint,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center"
  },
  primaryButtonPressed: {
    opacity: 0.9
  },
  primaryButtonDisabled: {
    opacity: 0.6
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16
  },
  oauthButton: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#E4E7EC",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#F8FAFC"
  },
  oauthText: {
    color: "#344054"
  },
  errorBox: {
    backgroundColor: "#FEF3F2",
    borderWidth: 1,
    borderColor: "#FDA29B",
    padding: 12,
    borderRadius: 12
  },
  errorText: {
    color: "#B42318"
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "center"
  },
  link: {
    paddingVertical: 4
  },
  supportLink: {
    alignSelf: "center",
    paddingVertical: 8
  }
})
