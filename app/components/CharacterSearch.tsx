"use client";

import Image from "next/image";
import Link from "next/link";
import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { IoSearch, IoClose, IoFilter } from "react-icons/io5";
import { buildCharacterSearchUrl } from "../lib/rick-and-morty";
import { Character, SearchFilters } from "../types/rick-and-morty";

const initialFilters: SearchFilters = {
  name: "",
  status: "",
  type: "",
  gender: "",
};

export default function CharacterSearch() {
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("Escribe o filtra para buscar en tiempo real.");

  const hasFilters = useMemo(
    () => Object.values(filters).some((value) => value.trim().length > 0),
    [filters],
  );
  const visibleCharacters = hasFilters ? characters : [];
  const visibleMessage = hasFilters ? message : "Escribe o filtra para buscar en tiempo real.";

  useEffect(() => {
    if (!hasFilters) {
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setIsLoading(true);
      setMessage("");

      try {
        const res = await fetch(buildCharacterSearchUrl(filters), {
          signal: controller.signal,
        });

        if (res.status === 404) {
          setCharacters([]);
          setMessage("No hay personajes con esos filtros.");
          return;
        }

        if (!res.ok) {
          throw new Error("Error en la busqueda.");
        }

        const data = await res.json();
        setCharacters(data.results);
      } catch {
        if (!controller.signal.aborted) {
          setCharacters([]);
          setMessage("No se pudo completar la busqueda.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 350);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [filters, hasFilters]);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFilters((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function clearFilters() {
    setFilters(initialFilters);
  }

  return (
    <section
      id="busqueda"
      className="border-y border-emerald-950/10 bg-[#101715] px-4 py-12 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-lime-300">
              CSR con hooks
            </p>
            <h2 className="mt-2 text-4xl font-black">Busqueda en tiempo real</h2>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white transition hover:border-lime-300 hover:bg-lime-300 hover:text-zinc-950"
          >
            <IoClose aria-hidden />
            Limpiar
          </button>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/20">
          <div className="grid gap-3 md:grid-cols-4">
          <label className="relative block">
            <IoSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              name="name"
              value={filters.name}
              onChange={handleChange}
              placeholder="Nombre"
              className="h-12 w-full rounded-lg border border-white/10 bg-white pl-10 pr-3 text-zinc-950 outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/30"
            />
          </label>

          <SelectFilter name="status" value={filters.status} onChange={handleChange}>
            <option value="">Status</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </SelectFilter>

          <label className="relative block">
            <IoFilter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              name="type"
              value={filters.type}
              onChange={handleChange}
              placeholder="Type"
              className="h-12 w-full rounded-lg border border-white/10 bg-white pl-10 pr-3 text-zinc-950 outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/30"
            />
          </label>

          <SelectFilter name="gender" value={filters.gender} onChange={handleChange}>
            <option value="">Gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </SelectFilter>
          </div>
        </div>

        <div className="mt-6 min-h-32">
          {isLoading && hasFilters && <p className="text-lime-200">Buscando personajes...</p>}
          {!isLoading && visibleMessage && <p className="text-zinc-400">{visibleMessage}</p>}
          {!isLoading && visibleCharacters.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleCharacters.map((character) => (
                <Link
                  key={character.id}
                  href={`/character/${character.id}`}
                  className="group grid grid-cols-[76px_1fr] gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-3 transition hover:-translate-y-1 hover:border-lime-300/80 hover:bg-white/10"
                >
                  <Image
                    src={character.image}
                    alt={character.name}
                    width={72}
                    height={72}
                    className="h-[76px] w-[76px] rounded-md object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-white group-hover:text-lime-200">
                      {character.name}
                    </h3>
                    <p className="text-sm text-zinc-400">{character.status}</p>
                    <p className="truncate text-sm text-zinc-500">{character.species}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface SelectFilterProps {
  name: keyof SearchFilters;
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  children: React.ReactNode;
}

function SelectFilter({ name, value, onChange, children }: SelectFilterProps) {
  return (
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="h-12 rounded-lg border border-white/10 bg-white px-3 text-zinc-950 outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/30"
    >
      {children}
    </select>
  );
}
