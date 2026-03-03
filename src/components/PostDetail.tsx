import type { SimpsonsCharacterResult } from '../lib/api';

type PostDetailProps = {
  post: SimpsonsCharacterResult | null;
};

export default function PostDetail({ post }: PostDetailProps) {
  if (!post) {
    return (
      <section className="panel detail-panel empty-state">
        <h2>Selecciona un personaje</h2>
        <p>Haz clic en una tarjeta para ver el detalle del personaje.</p>
      </section>
    );
  }

  return (
    <section className="panel detail-panel">
      <span className="post-card-id">#{post.id} · {post.status}</span>
      <h2>{post.name}</h2>
      <p className="detail-body">
        <strong>Ocupación:</strong> {post.occupation}<br />
        <strong>Género:</strong> {post.gender}<br />
        <strong>Edad:</strong> {post.age}<br />
        <strong>Fecha de nacimiento:</strong> {post.birthdate}
      </p>

      <div className="comments-header">
        <h3>Frases</h3>
        <span>{post.phrases.length}</span>
      </div>

      <ul className="comment-list">
        {post.phrases.map((phrase, i) => (
          <li key={i} className="comment-card">
            <p>{phrase}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
