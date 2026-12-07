import { logout } from "@/actions/auth";
import { firstName, initials } from "@/utils/initials";

export type HomeViewProps = {
  user: { id: string; name?: string | null; username?: string; email?: string | null };
  ssoUrl: string;
};

const row = "flex items-baseline justify-between gap-6 py-3.5";

export function HomeView({ user, ssoUrl }: HomeViewProps) {
  const display = user.name ?? user.username ?? "";

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
      <div className="pt-12 sm:pt-20">
        <div
          role="img"
          aria-label="Sesi tersambung ke Arthatech"
          className="flex max-w-sm items-center"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-ink font-display text-lg font-semibold text-white">
            A
          </span>
          <span className="relative h-px flex-1 bg-accent">
            <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-paper" />
          </span>
          <span className="grid size-12 place-items-center rounded-2xl bg-accent font-display text-lg font-semibold text-white">
            {initials("Aplikasi Kedua")}
          </span>
        </div>

        <h1 className="mt-10 font-display text-5xl font-semibold tracking-tight sm:text-7xl">
          Halo, {firstName(display, "kamu")}.
        </h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          Kamu masuk ke Aplikasi Kedua lewat akun Arthatech.
        </p>
      </div>

      <section aria-labelledby="akun-title" className="mt-12 max-w-xl">
        <h2 id="akun-title" className="font-display text-xl font-semibold">
          Akun yang sedang dipakai
        </h2>
        <dl className="mt-3 divide-y divide-line border-y border-line">
          <div className={row}>
            <dt className="text-muted">Nama</dt>
            <dd className="text-right">{user.name ?? "-"}</dd>
          </div>
          <div className={row}>
            <dt className="text-muted">Username</dt>
            <dd className="text-right">{user.username ? `@${user.username}` : "-"}</dd>
          </div>
          <div className={row}>
            <dt className="text-muted">Email</dt>
            <dd className="break-all text-right">{user.email ?? "-"}</dd>
          </div>
          <div className={row}>
            <dt className="text-muted">ID akun</dt>
            <dd className="break-all text-right font-mono text-xs">{user.id}</dd>
          </div>
        </dl>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href={ssoUrl}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink/85"
        >
          Buka Arthatech
        </a>
        <form action={logout}>
          <button className="rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-ink">
            Keluar
          </button>
        </form>
      </div>
      <p className="mt-3 max-w-sm text-sm text-muted">
        Keluar dari sini juga mengeluarkan kamu dari Arthatech.
      </p>
    </main>
  );
}
