import type { SimpsonsEpisode } from '../lib/api';

type EpListProps = {
  episo: SimpsonsEpisode[];
  selectedPostId: number | null;
  onSelectPost: (post: SimpsonsEpisode) => void;
  loading: boolean;
  error: string;
};


export default function PostList({ episo, selectedPostId, onSelectPost, loading, error }: EpListProps) {
  if (loading) {
    return <section className="panel"><p>Cargando personajes...</p></section>;
  }

  if (error) {
    return <section className="panel"><p className="error-text">{error}</p></section>;
  }

  if (!episo.length) {
    return <section className="panel"><p>No hay personajes que coincidan con la busqueda.</p></section>;
  }

  return (
    <section className="panel post-list">
      {episo.map((epi) => (
        <button
          key={epi.id}
          type="button"
          className={`post-card ${selectedPostId === epi.id ? 'selected' : ''}`}
          onClick={() => onSelectPost(epi)}
        >
            <span className="post-card-id">#{epi.episode_number} · {epi.name}</span>
            <p>{epi.airdate} · {epi.season} personajes</p>
            <p>{epi.synopsis}</p>
        </button>
      ))}
    </section>
  );
}
