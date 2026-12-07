/**
 * Cek konfigurasi SSO sebelum menjalankan app.
 * Pemakaian: npm run check:sso  (membaca .env lewat --env-file)
 */
import { existsSync } from "node:fs";

if (existsSync(".env")) process.loadEnvFile(".env");

const missing = ["AUTH_SECRET", "SSO_ISSUER", "SSO_CLIENT_ID", "SSO_CLIENT_SECRET"].filter(
  (name) => !process.env[name],
);
if (missing.length) {
  console.error(`Env belum diisi: ${missing.join(", ")}`);
  process.exit(1);
}

const issuer = process.env.SSO_ISSUER;
const url = `${issuer}/.well-known/openid-configuration`;

try {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const doc = await res.json();
  console.log("OK  discovery:", url);
  console.log("OK  issuer cocok:", doc.issuer === issuer);
  console.log(
    "\nDaftarkan client di sso-main (jika belum):\n" +
      `  npm run client:create -- "${process.env.SSO_CLIENT_ID}" http://localhost:3001/api/auth/callback/arthatech`,
  );
} catch (error) {
  console.error(`GAGAL membaca ${url}:`, error.message);
  console.error("Pastikan sso-main berjalan dan SSO_ISSUER benar.");
  process.exit(1);
}
