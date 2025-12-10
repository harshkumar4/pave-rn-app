import { ReactNode, useEffect } from "react"
import { Provider } from "react-redux"

import { clearAuthToken, setAuthToken } from "@/services/api-client"
import { store } from "@/store"
import {
  AuthState,
  hydrateSession,
  loginThunk,
  logoutThunk,
  registerThunk
} from "@/store/authSlice"
import { useAppDispatch, useAppSelector } from "@/store/hooks"

type UseAuth = {
  user: AuthState["user"]
  token: string | null
  isHydrating: boolean
  status: AuthState["status"]
  error: string | null
  login: (username: string, password: string) => Promise<void>
  register: (payload: {
    name?: string
    email: string
    password: string
  }) => Promise<boolean>
  logout: () => Promise<void>
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>
}

export function useAuth(): UseAuth {
  const dispatch = useAppDispatch()
  const { token, user, hydrated, status, error } = useAppSelector(
    state => state.auth
  )

  useEffect(() => {
    if (!hydrated) {
      dispatch(hydrateSession())
    }
  }, [hydrated, dispatch])

  useEffect(() => {
    setAuthToken(token)
    if (!token) {
      clearAuthToken()
    }
  }, [token])

  const login = async (username: string, password: string) => {
    await dispatch(loginThunk({ username, password })).unwrap()
  }

  const register = async ({
    name,
    email,
    password
  }: {
    name?: string
    email: string
    password: string
  }) => {
    const result = await dispatch(
      registerThunk({ name, email, password })
    ).unwrap()
    return Boolean(result.token)
  }

  const logout = async () => {
    await dispatch(logoutThunk()).unwrap()
  }

  return {
    user,
    token,
    isHydrating: !hydrated,
    status,
    error,
    login,
    register,
    logout
  }
}
