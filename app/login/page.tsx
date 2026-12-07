import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginButton } from "@/components/login-button";
import { FormError } from "@/components/ui/form-error";
import { toInternalPath } from "@/utils/safe-callback";
import { DEFAULT_LOGIN_ERROR, LOGIN_ERRORS } from "@/constants/messages";

type Props = {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const { callbackUrl, error } = await searchParams;
  const target = toInternalPath(callbackUrl, (await headers()).get("host"));

  if ((await auth())?.user) redirect(target);

  return (
    <main className="min-h-screen grid place-items-center p-4">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Masuk ke Aplikasi Kedua</h1>
        <p className="text-muted">
          Login memakai akun Arthatech (SSO).
        </p>
        <FormError
          message={error ? (LOGIN_ERRORS[error] ?? DEFAULT_LOGIN_ERROR) : undefined}
        />
        <LoginButton callbackUrl={target} />
      </div>
    </main>
  );
}
