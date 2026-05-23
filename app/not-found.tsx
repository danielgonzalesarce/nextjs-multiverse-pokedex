import Link from "next/link";
import { IoArrowBack, IoPlanet } from "react-icons/io5";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-zinc-950 px-4 text-white">
      <section className="max-w-xl text-center">
        <IoPlanet className="mx-auto mb-5 text-6xl text-lime-300" />
        <h1 className="text-4xl font-black">Personaje no encontrado</h1>
        <p className="mt-4 text-zinc-300">
          La ruta solicitada no existe o la API no devolvio informacion para ese id.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-lime-300 px-5 text-sm font-black text-zinc-950 transition hover:bg-lime-200"
        >
          <IoArrowBack aria-hidden />
          Ir al inicio
        </Link>
      </section>
    </main>
  );
}
