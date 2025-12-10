import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"
import * as SecureStore from "expo-secure-store"

import {
  AuthUser,
  extractToken,
  loginRequest,
  registerRequest,
  TOKEN_KEY
} from "@/services/auth-service"

type AuthState = {
  token: string | null
  user: AuthUser | null
  status: "idle" | "loading"
  error: string | null
  hydrated: boolean
}

const initialState: AuthState = {
  token: null,
  user: null,
  status: "idle",
  error: null,
  hydrated: false
}

export const hydrateSession = createAsyncThunk(
  "auth/hydrateSession",
  async () => {
    const storedToken = await SecureStore.getItemAsync(TOKEN_KEY)
    return storedToken
  }
)

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ username, password }: { username: string; password: string }) => {
    const result = await loginRequest(username, password)
    const token = extractToken(result)

    if (!token) {
      throw new Error(
        "Login succeeded but no token was returned by the server."
      )
    }

    await SecureStore.setItemAsync(TOKEN_KEY, token)

    const user: AuthUser | null = result.user ?? { name: username }
    return { token, user }
  }
)

export const registerThunk = createAsyncThunk(
  "auth/register",
  async ({
    name,
    email,
    password
  }: {
    name?: string
    email: string
    password: string
  }) => {
    const result = await registerRequest({ name, email, password })
    const token = extractToken(result)

    if (token) {
      await SecureStore.setItemAsync(TOKEN_KEY, token)
    }

    const user: AuthUser | null = result.user ?? { name, email }
    return { token: token ?? null, user }
  }
)

export const logoutThunk = createAsyncThunk("auth/logout", async () => {
  await SecureStore.deleteItemAsync(TOKEN_KEY)
  return true
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthState(
      state,
      action: PayloadAction<{ token: string | null; user: AuthUser | null }>
    ) {
      state.token = action.payload.token
      state.user = action.payload.user
    }
  },
  extraReducers: builder => {
    builder
      .addCase(hydrateSession.fulfilled, (state, action) => {
        state.token = action.payload ?? null
        state.hydrated = true
      })
      .addCase(hydrateSession.rejected, state => {
        state.hydrated = true
      })
      .addCase(loginThunk.pending, state => {
        state.status = "loading"
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "idle"
        state.token = action.payload.token
        state.user = action.payload.user
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "idle"
        state.error = action.error.message ?? "Unable to sign in."
      })
      .addCase(registerThunk.pending, state => {
        state.status = "loading"
        state.error = null
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.status = "idle"
        state.token = action.payload.token
        state.user = action.payload.user
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = "idle"
        state.error = action.error.message ?? "Unable to create your account."
      })
      .addCase(logoutThunk.pending, state => {
        state.status = "loading"
      })
      .addCase(logoutThunk.fulfilled, state => {
        state.status = "idle"
        state.token = null
        state.user = null
      })
  }
})

export const { setAuthState } = authSlice.actions

export type { AuthState }
export default authSlice.reducer
