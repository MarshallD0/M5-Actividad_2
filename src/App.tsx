import { useMemo, useState } from 'react';
import SearchBar from './components/SearchBar';
import PostList from './components/PostList';
import EpList from './components/EpList';
import PostDetail from './components/PostDetail';
import { usePosts } from './hooks/usePosts';
import { useEpisodes } from './hooks/useComments';
import type { SimpsonsCharacterResult, SimpsonsEpisode } from './lib/api';
//No cambie mucho los nombres, ahora me arrepiento

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<SimpsonsCharacterResult | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<SimpsonsEpisode | null>(null);
  const [view, setView] = useState<'characters' | 'episodes'>('characters');
  const { filteredPosts, posts, loading, error } = usePosts(searchTerm);
  const { filteredEpisodes, episodes, loading: epLoading, error: epError } = useEpisodes(searchTerm);

  const stats = useMemo(() => {
    return {
      total: view === 'characters' ? posts.length : episodes.length,
      filtered: view === 'characters' ? filteredPosts.length : filteredEpisodes.length,
      selected: view === 'characters' ? (selectedPost?.name ?? 'Ninguno') : (selectedEpisode?.name ?? 'Ninguno'),
    };
  }, [view, posts.length, episodes.length, filteredPosts.length, filteredEpisodes.length, selectedPost, selectedEpisode]);

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Practica React + TypeScript</p>
        <h1>Explorador de personajes</h1>
        <p>
          Consume la API de Los Simpsons con <code>fetch</code>, usa <code>useEffect</code> para cargar datos
          y filtra resultados con un formulario controlado.
        </p>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total</span>
          <strong>{stats.total}</strong>
        </article>
        <article className="stat-card">
          <span>Filtrados</span>
          <strong>{stats.filtered}</strong>
        </article>
        <article className="stat-card">
          <span>Seleccionado</span>
          <strong>{stats.selected}</strong>
        </article>
      </section>

      <section className="layout">
        <div className="sidebar-stack" style={{ display: 'grid', gap: '12px' }}>
          <section
            className="controls panel" //Aqui esta el boton y la barra de busqueda 
            style={{ display: 'grid', gap: '12px', padding: '12px' }}
          >
            <SearchBar value={searchTerm} onChange={setSearchTerm} />

            <div className="view-toggle" style={{ width: '100%' }}>
              <button
                type="button"
                className={view === 'characters' ? 'active' : ''}
                onClick={() => setView('characters')}
              >
                Personajes
              </button>
              <button
                type="button"
                className={view === 'episodes' ? 'active' : ''}
                onClick={() => setView('episodes')}
              >
                Episodios
              </button>
            </div>
          </section>

          {view === 'characters' ? (//Magia aqui se hace el cambio de vista entre personajes y episodios
            <PostList
              posts={filteredPosts}
              selectedPostId={selectedPost?.id ?? null}
              onSelectPost={setSelectedPost}
              loading={loading}
              error={error}
            />
          ) : (
            <EpList
              episo={filteredEpisodes}
              selectedPostId={selectedEpisode?.id ?? null}
              onSelectPost={setSelectedEpisode}
              loading={epLoading}
              error={epError}
            />
          )}
        </div>

        <PostDetail post={selectedPost} />
      </section>
    </main>
  );
}