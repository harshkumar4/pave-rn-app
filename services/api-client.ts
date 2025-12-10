import axios from "axios"

// const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api';
const API_BASE_URL = "http://192.168.1.5:8000/api"

type ApiError = {
  detail?: string
  error?: string
  message?: string
}

let authToken: string | null = null

export function setAuthToken(token: string | null | undefined) {
  authToken = token ?? null
}

export function clearAuthToken() {
  authToken = null
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
})

api.interceptors.request.use(
  async config => {
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`
    }
    return config
  },
  error => Promise.reject(error)
)

api.interceptors.response.use(
  response => response,
  error => {
    const data: ApiError | undefined = error?.response?.data
    const message =
      data?.detail ||
      data?.error ||
      data?.message ||
      error?.message ||
      "Unable to complete the request."
    return Promise.reject(new Error(message))
  }
)

export async function postJson<TResponse>(
  path: string,
  body: Record<string, unknown>
): Promise<TResponse> {
  const response = await api.post<TResponse>(path, body)
  return response.data as TResponse
}

export { API_BASE_URL, api }
