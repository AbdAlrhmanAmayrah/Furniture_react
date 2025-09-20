const envBase = (import.meta as any).env?.VITE_API_BASE_URL as string | undefined
export const API_BASE_URL = envBase || ''

export async function apiPost<TRequest, TResponse>(path: string, body: TRequest, init?: RequestInit): Promise<TResponse> {
  const isAbsolute = path.startsWith('http')
  const url = isAbsolute ? path : `${API_BASE_URL}${path}`
  const response = await fetch(url || path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    body: JSON.stringify(body),
    ...init,
  })
  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(errorText || `Request failed with ${response.status}`)
  }
  return response.json() as Promise<TResponse>
}
