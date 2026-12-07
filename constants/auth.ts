/** Id provider; menentukan redirect URI: /api/auth/callback/<id>. */
export const SSO_PROVIDER_ID = "arthatech";

/**
 * Nama cookie khusus aplikasi ini. Cookie tidak dibedakan per port, jadi
 * tanpa prefix sendiri sso-second akan menimpa cookie sesi sso-main di localhost.
 */
export const COOKIE_PREFIX = "sso-second";
