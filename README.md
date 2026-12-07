# SSO Second

Aplikasi client kedua yang login lewat **sso-main** (OpenID Connect,
authorization code + PKCE). Next.js 15 + NextAuth v5.

## Setup

1. Jalankan sso-main di `http://localhost:3000`.
2. Daftarkan client ini **di folder sso-main**:
   ```bash
   npm run client:create -- "sso-second" http://localhost:3001/api/auth/callback/arthatech
   ```
   Simpan `clientSecret` yang tampil (hanya sekali).
3. Di folder ini:
   ```bash
   npm install
   cp .env.example .env     # isi AUTH_SECRET dan SSO_CLIENT_SECRET
   npm run check:sso        # cek discovery sso-main
   npm run dev              # http://localhost:3001
   ```

`SSO_CLIENT_ID` harus sama dengan `clientId` yang dibuat sso-main (nama
dikecilkan, spasi jadi `-`). Untuk produksi, ganti URL redirect di langkah 2
dan `SSO_ISSUER` ke domain sebenarnya.

## Struktur

```
app/            Halaman (/, /login) dan handler NextAuth
actions/        Server action logout
components/     LoginButton, ui/
constants/      Id provider, prefix cookie, pesan error
hooks/          useSsoLogin
lib/            env (lazy), sso-provider (konfigurasi OIDC), sso-logout
scripts/        check-sso.mjs
utils/          safe-callback
auth.ts         Konfigurasi NextAuth
middleware.ts   Semua halaman wajib login kecuali /login
```

## Catatan

- Cookie memakai prefix `sso-second.` supaya tidak menimpa cookie sesi
  sso-main saat keduanya jalan di `localhost` (cookie tidak dibedakan per port).
- "Keluar" memakai logout terpusat: sesi lokal dihapus, lalu browser diarahkan ke
  `/oauth/logout` di sso-main dan kembali ke `/login` di sini. Origin aplikasi ini
  (mis. `http://localhost:3001`) harus sama dengan origin salah satu redirect URI
  yang terdaftar di sso-main untuk client ini.
