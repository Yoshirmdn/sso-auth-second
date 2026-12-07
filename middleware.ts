export { auth as middleware } from "@/auth";

// semua halaman butuh login, kecuali /login, API auth, dan aset statis
export const config = {
  matcher: ["/((?!api|login|_next/static|_next/image|favicon.ico).*)"],
};
