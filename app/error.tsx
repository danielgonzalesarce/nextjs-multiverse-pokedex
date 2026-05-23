"use client";

import { IoRefresh } from "react-icons/io5";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-zinc-950 px-4 text-white">
      <section className="max-w-xl text-center">
        <h1 className="text-4xl font-black">Algo salio mal</h1>
        <p className="mt-4 text-zinc-300">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-lime-300 px-5 text-sm font-black text-zinc-950 transition hover:bg-lime-200"
        >
          <IoRefresh aria-hidden />
          Reintentar
        </button>
      </section>
    </main>
  );
}
