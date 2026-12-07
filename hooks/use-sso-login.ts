"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { SSO_PROVIDER_ID } from "@/constants/auth";

/** Mulai login lewat sso-main dan arahkan balik ke `callbackUrl`. */
export function useSsoLogin(callbackUrl: string) {
  const [loading, setLoading] = useState(false);

  async function login() {
    if (loading) return;
    setLoading(true);
    await signIn(SSO_PROVIDER_ID, { redirectTo: callbackUrl });
  }

  return { loading, login };
}
