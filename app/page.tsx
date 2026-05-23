import Image from "next/image";
import Link from "next/link";
import { IoFlash, IoPlanet, IoRadio, IoSearch, IoTime } from "react-icons/io5";
import CharacterSearch from "./components/CharacterSearch";
import { getCharactersPage } from "./lib/rick-and-morty";

export default async function Home() {
  const data = await getCharactersPage();
  const characters = data.results;

  return (
    <main className="min-h-screen bg-[#eef3f0] text-zinc-950">
      <section className="border-b border-emerald-900/10 bg-[linear-gradient(135deg,#0b1210_0%,#12372d_55%,#d7ff63_140%)] px-4 pb-12 pt-6 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav className="mb-10 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 text-xl font-black tracking-tight">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-lime-300 text-zinc-950">
                <IoPlanet aria-hidden />
              </span>
              <span>Rick and Morty</span>
            </Link>
            <a
              href="https://rickandmortyapi.com/documentation/#character"
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-lime-300 hover:bg-lime-300 hover:text-zinc-950"
              target="_blank"
              rel="noreferrer"
            >
              Documentacion
            </a>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-lg bg-lime-300 px-3 py-1.5 text-sm font-black text-zinc-950 shadow-lg shadow-lime-950/20">
                <IoFlash aria-hidden />
                SSG + CSR + ISR
              </p>
              <h1 className="max-w-3xl text-5xl font-black leading-[1.02] sm:text-6xl">
                Catalogo del multiverso con Next.js
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50/80">
                Personajes cacheados, busqueda instantanea y fichas estaticas con
                revalidacion cada 10 dias.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#personajes"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-lime-300 px-5 text-sm font-black text-zinc-950 transition hover:bg-lime-200"
                >
                  <IoPlanet aria-hidden />
                  Ver personajes
                </a>
                <a
                  href="#busqueda"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-bold text-white transition hover:border-lime-300 hover:text-lime-200"
                >
                  <IoSearch aria-hidden />
                  Buscar ahora
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {characters.slice(0, 4).map((character) => (
                <Link
                  key={character.id}
                  href={`/character/${character.id}`}
                  className="group overflow-hidden rounded-lg border border-white/10 bg-white/10 shadow-2xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 hover:border-lime-300/80 hover:bg-white/15"
                >
                  <Image
                    src={character.image}
                    alt={character.name}
                    width={300}
                    height={300}
                    className="aspect-square w-full object-cover saturate-110 transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="border-t border-white/10 p-3">
                    <p className="truncate text-sm font-black group-hover:text-lime-200">
                      {character.name}
                    </p>
                    <p className="text-xs text-emerald-50/60">{character.status}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <StatCard icon={<IoRadio />} label="Personajes API" value={data.info.count} />
            <StatCard icon={<IoPlanet />} label="Primera carga" value="SSG" />
            <StatCard icon={<IoTime />} label="Detalle ISR" value="10 dias" />
          </div>
        </div>
      </section>

      <section id="personajes" className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">
                SSG con force-cache
              </p>
              <h2 className="mt-2 text-4xl font-black">Personajes principales</h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-zinc-600">
              Esta primera pagina se obtiene en un Server Component usando
              <span className="font-semibold"> cache: &quot;force-cache&quot;</span>, por eso queda
              preparada para despliegue estatico.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {characters.map((character) => (
              <Link
                key={character.id}
                href={`/character/${character.id}`}
                className="group overflow-hidden rounded-lg border border-emerald-950/10 bg-white shadow-sm transition hover:-translate-y-1 hover:border-emerald-500 hover:shadow-xl"
              >
                <div className="relative overflow-hidden bg-emerald-950">
                  <Image
                    src={character.image}
                    alt={character.name}
                    width={300}
                    height={300}
                    className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-black text-zinc-950 shadow">
                    #{character.id}
                  </span>
                </div>
                <div className="p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="truncate text-lg font-black group-hover:text-emerald-700">
                      {character.name}
                    </h3>
                    <span className={statusClass(character.status)}>
                      {character.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-700">{character.species}</p>
                  <p className="mt-1 text-sm text-zinc-500">
                    {character.gender} - {character.location.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CharacterSearch />

      <section className="bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">
              Justificacion
            </p>
            <h2 className="mt-2 text-3xl font-black">
              Por que se uso SSG, CSR e ISR
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Justification
              title="Lista principal"
              text="Uso SSG porque la API publica no cambia en cada visita y force-cache evita pedir los mismos datos en cada render."
            />
            <Justification
              title="Busqueda"
              text="Uso CSR porque depende de lo que escribe el usuario; useState guarda filtros y useEffect consulta la API en tiempo real."
            />
            <Justification
              title="Detalle"
              text="Uso ISR porque las rutas se generan estaticamente por id y se actualizan cada 10 dias con revalidate."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/10 p-4 shadow-lg shadow-black/10 backdrop-blur">
      <div className="mb-3 text-2xl text-lime-300">{icon}</div>
      <p className="text-sm text-emerald-50/60">{label}</p>
      <p className="mt-1 text-3xl font-black">{value}</p>
    </div>
  );
}

function Justification({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-lg border border-emerald-950/10 bg-[#f7faf8] p-5">
      <h3 className="text-lg font-black">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600">{text}</p>
    </article>
  );
}

function statusClass(status: string) {
  const base = "shrink-0 rounded-md px-2 py-1 text-xs font-black";

  if (status === "Alive") {
    return `${base} bg-emerald-100 text-emerald-800`;
  }

  if (status === "Dead") {
    return `${base} bg-rose-100 text-rose-800`;
  }

  return `${base} bg-zinc-100 text-zinc-700`;
}
