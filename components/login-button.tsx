"use client";
import { useSsoLogin } from "@/hooks/use-sso-login";
import { SubmitButton } from "@/components/ui/submit-button";

export function LoginButton({ callbackUrl }: { callbackUrl: string }) {
  const { loading, login } = useSsoLogin(callbackUrl);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        login();
      }}
    >
      <SubmitButton
        loading={loading}
        idle="Masuk dengan Arthatech"
        busy="Mengalihkan..."
      />
    </form>
  );
}
