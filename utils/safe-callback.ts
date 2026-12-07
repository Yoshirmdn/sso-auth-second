/** Hanya izinkan path relatif internal, untuk mencegah open redirect. */
export function safeCallbackUrl(value: string | null | undefined, fallback = "/") {
  const isInternal =
    !!value &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.startsWith("/\\");
  return isInternal ? value : fallback;
}

/**
 * NextAuth mengirim callbackUrl berupa URL absolut. Ubah ke path internal
 * bila host-nya sama dengan host request; selain itu jatuh ke fallback.
 */
export function toInternalPath(value: string | undefined, host: string | null) {
  if (value?.startsWith("http") && host) {
    try {
      const url = new URL(value);
      if (url.host === host) return safeCallbackUrl(url.pathname + url.search);
    } catch {
      /* abaikan, pakai fallback */
    }
  }
  return safeCallbackUrl(value);
}
