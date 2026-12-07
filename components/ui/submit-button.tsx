import type { ReactNode } from "react";

type Props = { loading: boolean; idle: ReactNode; busy?: ReactNode };

export function SubmitButton({ loading, idle, busy = "Memproses..." }: Props) {
  return (
    <button
      disabled={loading}
      className="w-full bg-accent text-white rounded-full py-2.5 font-medium disabled:opacity-50"
    >
      {loading ? busy : idle}
    </button>
  );
}
