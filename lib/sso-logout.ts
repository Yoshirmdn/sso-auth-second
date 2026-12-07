import { env } from "./env";

/** URL logout di sso-main; setelah selesai pengguna dikembalikan ke `returnTo`. */
export function buildSsoLogoutUrl(returnTo: string) {
  const url = new URL("/oauth/logout", env.ssoIssuer);
  url.searchParams.set("client_id", env.ssoClientId);
  url.searchParams.set("post_logout_redirect_uri", returnTo);
  return url.toString();
}
