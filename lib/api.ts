/** Calls this app's API, and throws the server's message on failure. */
export async function api<T>(
  url: string,
  method = 'GET',
  body?: unknown,
): Promise<T> {
  const response = await fetch(url, {
    method,
    ...(body !== undefined && {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || 'An unexpected error occurred');
  }
  return data;
}

export const fetcher = <T>(url: string) => api<T>(url);
