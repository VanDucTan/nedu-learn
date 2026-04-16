// src/shared/config/api-client.ts
// Bridge duy nhất giữa FE và BE. KHÔNG gọi fetch ngoài file này.
import { supabase } from './supabase'
import { env } from './env'

export class ApiError extends Error {
  status: number
  code?: string
  details?: unknown

  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

type Method = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'

interface RequestOptions {
  method: Method
  path: string
  body?: unknown
  timeoutMs?: number
  headers?: Record<string, string>
}

async function request<T>(options: RequestOptions): Promise<T> {
  const { method, path, body, timeoutMs = 10_000, headers: extraHeaders } = options

  const { data: { session } } = await supabase.auth.getSession()
  const accessToken = session?.access_token

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...(extraHeaders ?? {}),
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  const url = `${env.API_URL}${path.startsWith('/') ? path : `/${path}`}`

  let res: Response
  try {
    res = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
  } finally {
    clearTimeout(timeoutId)
  }

  if (res.status === 204) return undefined as T

  const text = await res.text()
  const parsed = text ? JSON.parse(text) : null

  if (!res.ok) {
    const rawMessage = parsed?.message
    const message = Array.isArray(rawMessage) ? rawMessage.join('; ') : (rawMessage ?? res.statusText)
    throw new ApiError(res.status, message, parsed?.code, parsed?.details)
  }

  // Unwrap { data: ... } shape
  return (parsed?.data ?? parsed) as T
}

export const api = {
  get:    <T>(path: string, opts?: Partial<RequestOptions>) =>
            request<T>({ method: 'GET', path, ...opts }),
  post:   <T>(path: string, body?: unknown, opts?: Partial<RequestOptions>) =>
            request<T>({ method: 'POST', path, body, ...opts }),
  patch:  <T>(path: string, body?: unknown, opts?: Partial<RequestOptions>) =>
            request<T>({ method: 'PATCH', path, body, ...opts }),
  put:    <T>(path: string, body?: unknown, opts?: Partial<RequestOptions>) =>
            request<T>({ method: 'PUT', path, body, ...opts }),
  delete: <T>(path: string, opts?: Partial<RequestOptions>) =>
            request<T>({ method: 'DELETE', path, ...opts }),
}
