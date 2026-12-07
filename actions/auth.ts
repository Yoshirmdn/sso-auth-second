"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { buildSsoLogoutUrl } from "@/lib/sso-logout";

/** Keluar dari aplikasi ini, lalu dari sso-main (logout terpusat). */
export async function logout() {
  await signOut({ redirect: false });

  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  redirect(buildSsoLogoutUrl(`${proto}://${h.get("host")}/login`));
}
