/** Pesan error halaman /login berdasarkan query `?error=` dari NextAuth. */
export const LOGIN_ERRORS: Record<string, string> = {
  Configuration:
    "Konfigurasi SSO bermasalah. Periksa SSO_ISSUER, SSO_CLIENT_ID, dan SSO_CLIENT_SECRET.",
  AccessDenied: "Akses ditolak.",
  OAuthCallbackError: "Login SSO gagal, silakan coba lagi.",
  OAuthSignin: "Tidak bisa memulai login SSO, pastikan sso-main berjalan.",
};

export const DEFAULT_LOGIN_ERROR = "Terjadi kesalahan saat login, silakan coba lagi.";
