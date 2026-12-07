import type { OIDCConfig } from "next-auth/providers";
import { env } from "./env";
import { SSO_PROVIDER_ID } from "@/constants/auth";

/** Klaim yang dikirim sso-main di id_token / userinfo. */
export type SsoProfile = {
  sub: string;
  name?: string | null;
  email?: string | null;
  preferred_username?: string;
};

/** Provider OIDC ke sso-main (authorization code + PKCE, discovery otomatis). */
export function ssoProvider(): OIDCConfig<SsoProfile> {
  return {
    id: SSO_PROVIDER_ID,
    name: "Arthatech",
    type: "oidc",
    issuer: env.ssoIssuer,
    clientId: env.ssoClientId,
    clientSecret: env.ssoClientSecret,
    checks: ["pkce", "state"],
    profile: (p) => ({
      id: p.sub,
      name: p.name ?? p.preferred_username ?? null,
      email: p.email ?? null,
    }),
  };
}
