export type SimpsonsCharacter = {
  id: number;
  age: number;
  birthdate: string;
  description: string;
  first_appearance_ep_id: number;
  first_appearance_sh_id: number;
  gender: string;
  name: string;
  occupation: string;
  phrases: string[];
  portrait_path: string;
  status: string;
  first_appearance_ep: {
    id: number;
    airdate: string;
    description: string;
    episode_number: number;
    image_path: string;
    name: string;
    season: number;
    synopsis: string;
  };
  first_appearance_sh: {
    id: number;
    airdate: string;
    description: string;
    episode_number: number;
    image_path: string;
    name: string;
    season: number;
    synopsis: string;
  };
};


export type SimpsonsCharacterResult = {
  id: number;
  age: number;
  birthdate: string;
  gender: string;
  name: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
};

export type SimpsonsCharacterResponse = {
  count: number;
  next: string | null;
  prev: string | null;
  pages: number;
  results: SimpsonsCharacterResult[];
};


export type SimpsonsEpisode = {
  id: number;
  airdate: string;
  episode_number: number;
  image_path: string;
  name: string;
  season: number;
  synopsis: string;
};


export type SimpsonsEpisodeResponse = {
  count: number;
  next: string | null;
  prev: string | null;
  pages: number;
  results: SimpsonsEpisode[];
};


const API_BASE_URL = 'https://thesimpsonsapi.com/api';

async function handleResponse<T>(response: Response, defaultMessage: string): Promise<T> {
  if (!response.ok) {
    throw new Error(defaultMessage);
  }

  return response.json() as Promise<T>;
}

export async function fetchCharacters(page?: number): Promise<SimpsonsCharacterResponse> {
  const url = page ? `${API_BASE_URL}/characters?page=${page}` : `${API_BASE_URL}/characters`;
  const response = await fetch(url);
  return handleResponse<SimpsonsCharacterResponse>(response, 'No se pudieron cargar los personajes');
}

export async function fetchCharacterById(id: number): Promise<SimpsonsCharacter> {
  const response = await fetch(`${API_BASE_URL}/characters/${id}`);
  return handleResponse<SimpsonsCharacter>(response, 'No se pudo cargar el personaje');
}

export async function fetchEpisodes(page?: number): Promise<SimpsonsEpisodeResponse> {
  const url = page ? `${API_BASE_URL}/episodes?page=${page}` : `${API_BASE_URL}/episodes`;
  const response = await fetch(url);
  return handleResponse<SimpsonsEpisodeResponse>(response, 'No se pudieron cargar los episodios');
}

export async function fetchEpisodeById(id: number): Promise<SimpsonsEpisode> {
  const response = await fetch(`${API_BASE_URL}/episodes/${id}`);
  return handleResponse<SimpsonsEpisode>(response, 'No se pudo cargar el episodio');
}
