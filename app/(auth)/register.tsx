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

export default function RegisterScreen() {
  const router = useRouter()
  const { register, status, error: serverError } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [localError, setLocalError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const isBusy = status === "loading"
  const error = localError || serverError
  const disabled = useMemo(
    () => isBusy || !email.trim() || !password.trim(),
    [email, password, isBusy]
  )

  const handleSubmit = async () => {
    setLocalError("")
    setSuccessMessage("")

    if (!email.trim() || !password.trim()) {
      setLocalError("Please provide both email and password.")
      return
    }

    try {
      const autoLoggedIn = await register({
        name: name.trim(),
        email: email.trim(),
        password
      })
      setSuccessMessage(
        autoLoggedIn
          ? "Account created and signed in."
          : "Account created. You can now sign in."
      )
      router.replace(autoLoggedIn ? "/(tabs)" : "/login")
    } catch (err) {
      console.log(err)
      setLocalError(
        err instanceof Error ? err.message : "Unable to create your account."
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
          Sign Up
        </ThemedText>

        <ThemedView style={styles.card}>
          <View style={styles.header}>
            <ThemedText type="defaultSemiBold" style={styles.title}>
              Sign Up as a Student
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Let&apos;s make your admission journey smoother.
            </ThemedText>
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Username</ThemedText>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Alex Johnson"
              placeholderTextColor="#98A2B3"
              style={styles.input}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Email</ThemedText>
            <TextInput
              value={email}
              onChangeText={setEmail}
              inputMode="email"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="you@studentmail.com"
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
              placeholder="Create a strong password"
              placeholderTextColor="#98A2B3"
              style={styles.input}
            />
          </View>

          {error ? (
            <View style={styles.errorBox}>
              <ThemedText style={styles.errorText}>{error}</ThemedText>
            </View>
          ) : null}

          {successMessage ? (
            <View style={styles.successBox}>
              <ThemedText style={styles.successText}>
                {successMessage}
              </ThemedText>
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
                Sign Up as a Student
              </ThemedText>
            )}
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <ThemedText style={{ color: "#475467" }}>
              or continue with
            </ThemedText>
            <View style={styles.divider} />
          </View>

          <Pressable style={styles.oauthButton}>
            <ThemedText type="defaultSemiBold" style={styles.oauthText}>
              Log in with Google
            </ThemedText>
          </Pressable>

          <View style={styles.footer}>
            <ThemedText>Already have an account?</ThemedText>
            <Pressable
              onPress={() => router.replace("/login")}
              style={styles.link}
            >
              <ThemedText type="link">Log In</ThemedText>
            </Pressable>
          </View>
        </ThemedView>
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
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E4E7EC"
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
  successBox: {
    backgroundColor: "#ECFDF3",
    borderWidth: 1,
    borderColor: "#ABEFC6",
    padding: 12,
    borderRadius: 12
  },
  successText: {
    color: "#037A48"
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "center"
  },
  link: {
    paddingVertical: 4
  }
})
