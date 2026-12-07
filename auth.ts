import NextAuth from "next-auth";
import { ssoProvider, type SsoProfile } from "@/lib/sso-provider";
import { COOKIE_PREFIX } from "@/constants/auth";

const secure = process.env.NODE_ENV === "production";
const cookie = (name: string, maxAge?: number) => ({
  name: `${secure ? "__Secure-" : ""}${COOKIE_PREFIX}.${name}`,
  options: { httpOnly: true, sameSite: "lax" as const, path: "/", secure, maxAge },
});

// config berupa fungsi → env baru dibaca saat request, bukan saat build
export const { handlers, auth, signIn, signOut } = NextAuth(() => ({
  providers: [ssoProvider()],
  session: { strategy: "jwt" },
  pages: { signIn: "/login", error: "/login" },
  cookies: {
    sessionToken: cookie("session-token"),
    callbackUrl: cookie("callback-url"),
    csrfToken: { ...cookie("csrf-token"), name: `${COOKIE_PREFIX}.csrf-token` },
    pkceCodeVerifier: cookie("pkce", 900),
    state: cookie("state", 900),
  },
  callbacks: {
    authorized: ({ auth }) => !!auth?.user,

    jwt({ token, profile }) {
      // `profile` hanya ada saat login pertama
      if (profile) {
        token.sub = (profile as SsoProfile).sub;
        token.username = (profile as SsoProfile).preferred_username;
      }
      return token;
    },

    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      session.user.username = token.username as string | undefined;
      return session;
    },
  },
}));
