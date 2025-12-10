import { postJson } from "./api-client"

export type AuthUser = {
  name?: string
  email?: string
}

export type AuthResponse = {
  token?: string
  access?: string
  key?: string
  user?: AuthUser
}

export const TOKEN_KEY = "ptw_auth_token"

export async function loginRequest(username: string, password: string) {
  return postJson<AuthResponse>("/auth/login/", { username, password })
}

export async function registerRequest(payload: {
  username?: string
  email: string
  password: string
}) {
  return postJson<AuthResponse>("/auth/register/", payload)
}

export function extractToken(payload: AuthResponse): string | null {
  const tokenLike = payload?.token || payload?.access || payload?.key
  return typeof tokenLike === "string" ? tokenLike : null
}
