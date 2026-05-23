import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBack, IoCalendar, IoFilm, IoLocation, IoPulse } from "react-icons/io5";
import { getAllCharacters, getCharacter } from "../../lib/rick-and-morty";

interface CharacterPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  const characters = await getAllCharacters();

  return characters.map((character) => ({
    id: character.id.toString(),
  }));
}

export async function generateMetadata({ params }: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const character = await getCharacter(id);

    return {
      title: `${character.name} - Rick and Morty`,
      description: `Detalle de ${character.name} desde la API de Rick and Morty.`,
    };
  } catch {
    return {
      title: "Personaje no encontrado",
    };
  }
}

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id).catch(() => null);

  if (!character) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eef3f0] text-zinc-950">
      <section className="border-b border-emerald-950/10 bg-[linear-gradient(135deg,#0b1210_0%,#12372d_65%,#d7ff63_150%)] px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="mb-6 inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold transition hover:border-lime-300 hover:bg-lime-300 hover:text-zinc-950"
          >
            <IoArrowBack aria-hidden />
            Volver
          </Link>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-white text-zinc-950 shadow-2xl shadow-black/25">
            <div className="grid lg:grid-cols-[430px_1fr]">
              <div className="bg-[#101715] p-5">
                <Image
                  src={character.image}
                  alt={character.name}
                  width={420}
                  height={420}
                  className="aspect-square w-full rounded-lg object-cover shadow-xl"
                  priority
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">
                      Personaje #{character.id}
                    </p>
                    <h1 className="mt-2 text-4xl font-black leading-tight sm:text-5xl">
                      {character.name}
                    </h1>
                  </div>
                  <span className={statusClass(character.status)}>
                    {character.status}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Species" value={character.species} />
                  <Field label="Type" value={character.type || "Sin tipo especifico"} />
                  <Field label="Gender" value={character.gender} />
                  <Field label="API URL" value={character.url} />
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <InfoBlock
                    icon={<IoLocation />}
                    title="Origen"
                    value={character.origin.name}
                    url={character.origin.url}
                  />
                  <InfoBlock
                    icon={<IoPulse />}
                    title="Ubicacion actual"
                    value={character.location.name}
                    url={character.location.url}
                  />
                  <InfoBlock
                    icon={<IoCalendar />}
                    title="Creado"
                    value={new Date(character.created).toLocaleDateString("es-PE")}
                  />
                </div>

                <section className="mt-8">
                  <div className="mb-3 flex items-center gap-2">
                    <IoFilm className="text-emerald-700" />
                    <h2 className="text-2xl font-black">Episodios</h2>
                  </div>
                  <div className="grid max-h-64 gap-2 overflow-auto pr-2 sm:grid-cols-2">
                    {character.episode.map((episodeUrl) => {
                      const episodeId = episodeUrl.split("/").pop();

                      return (
                        <a
                          key={episodeUrl}
                          href={episodeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm font-semibold transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          Episodio {episodeId}
                        </a>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-lime-300/30 bg-lime-300/10 p-4 text-sm leading-6 text-lime-50">
            Esta ruta usa <strong>generateStaticParams</strong> para crear todos los
            personajes por id y <strong>revalidate: 864000</strong> para actualizar los
            datos cada 10 dias mediante ISR.
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-emerald-950/10 bg-[#f7faf8] p-4">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">{label}</p>
      <p className="mt-2 break-words font-bold">{value}</p>
    </div>
  );
}

function InfoBlock({
  icon,
  title,
  value,
  url,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  url?: string;
}) {
  return (
    <article className="rounded-lg border border-emerald-950/10 bg-[#eef3f0] p-4">
      <div className="mb-3 text-2xl text-emerald-700">{icon}</div>
      <h3 className="text-sm font-black uppercase tracking-[0.16em] text-zinc-500">{title}</h3>
      <p className="mt-2 font-bold">{value}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-900"
        >
          Ver recurso
        </a>
      )}
    </article>
  );
}

function statusClass(status: string) {
  const base = "inline-flex w-fit rounded-lg px-4 py-2 text-sm font-black";

  if (status === "Alive") {
    return `${base} bg-emerald-100 text-emerald-800`;
  }

  if (status === "Dead") {
    return `${base} bg-rose-100 text-rose-800`;
  }

  return `${base} bg-zinc-100 text-zinc-700`;
}
