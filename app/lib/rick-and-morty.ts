import { Character, CharacterListResponse, SearchFilters } from "../types/rick-and-morty";

const API_URL = "https://rickandmortyapi.com/api";
const TEN_DAYS = 60 * 60 * 24 * 10;

export async function getCharactersPage(page = 1): Promise<CharacterListResponse> {
  const res = await fetch(`${API_URL}/character?page=${page}`, {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error("No se pudo cargar la lista de personajes.");
  }

  return res.json();
}

export async function getAllCharacters(): Promise<Character[]> {
  const firstPage = await getCharactersPage(1);
  const ids = Array.from({ length: firstPage.info.count }, (_, index) => index + 1).join(",");
  const res = await fetch(`${API_URL}/character/${ids}`, {
    next: { revalidate: TEN_DAYS },
  });

  if (!res.ok) {
    throw new Error("No se pudo cargar el total de personajes.");
  }

  return res.json();
}

export async function getCharacter(id: string): Promise<Character> {
  const characters = await getAllCharacters();
  const character = characters.find((item) => item.id.toString() === id);

  if (!character) {
    throw new Error("Personaje no encontrado.");
  }

  return character;
}

export function buildCharacterSearchUrl(filters: SearchFilters) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    const cleanValue = value.trim();

    if (cleanValue) {
      params.set(key, cleanValue);
    }
  });

  const query = params.toString();
  return `${API_URL}/character${query ? `/?${query}` : ""}`;
}
