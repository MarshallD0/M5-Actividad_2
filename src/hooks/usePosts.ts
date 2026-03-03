import { useEffect, useMemo, useState } from 'react';
import { fetchCharacters, type SimpsonsCharacterResult } from '../lib/api';

export function usePosts(searchTerm: string) {
  const [posts, setPosts] = useState<SimpsonsCharacterResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        setLoading(true);
        setError('');
        const data = await fetchCharacters();
        if (active) setPosts(data.results);
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Error al cargar personajes');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadPosts();

    return () => {
      active = false;
    };
  }, []);

  const filteredPosts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return posts;

    return posts.filter((post) => post.name.toLowerCase().includes(normalized));
  }, [posts, searchTerm]);

  return {
    posts,
    filteredPosts,
    loading,
    error,
  };
}
