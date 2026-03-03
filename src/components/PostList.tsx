import type { SimpsonsCharacterResult } from '../lib/api';

type PostListProps = {
  posts: SimpsonsCharacterResult[];
  selectedPostId: number | null;
  onSelectPost: (post: SimpsonsCharacterResult) => void;
  loading: boolean;
  error: string;
};

export default function PostList({ posts, selectedPostId, onSelectPost, loading, error }: PostListProps) {
  if (loading) {
    return <section className="panel"><p>Cargando personajes...</p></section>;
  }

  if (error) {
    return <section className="panel"><p className="error-text">{error}</p></section>;
  }

  if (!posts.length) {
    return <section className="panel"><p>No hay personajes que coincidan con la busqueda.</p></section>;
  }

  return (
    <section className="panel post-list">
      {posts.map((post) => (
        <button
          key={post.id}
          type="button"
          className={`post-card ${selectedPostId === post.id ? 'selected' : ''}`}
          onClick={() => onSelectPost(post)}
        >
          <span className="post-card-id">#{post.id} · {post.status}</span>
          <strong>{post.name}</strong>
          <p>{post.occupation} · {post.gender} · {post.age} años</p>
        </button>
      ))}
    </section>
  );
}
