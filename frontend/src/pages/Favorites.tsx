import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { getFavorites, removeFavorite } from '../utils/favorites';

import Navbar from '../components/Navbar';

interface Movie {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
}

export default function Favorites() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchFavoriteMovies = async () => {
      const favoriteIds = getFavorites();
      const requests = favoriteIds.map((id) => api.get(`/movie/${id}`));
      try {
        const responses = await Promise.all(requests);
        const data = responses.map((res) => res.data);
        setMovies(data);
      } catch (err) {
        console.error('Erro ao carregar favoritos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteMovies();
  }, []);

  const handleRemove = (id: number) => {
    removeFavorite(id);
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  if (loading) return <p className="pt-20 text-center">Carregando favoritos...</p>;

  return (
    <>
    <Navbar/>
    <div className="pt-20 p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Filmes Favoritados</h1>

      {movies.length === 0 ? (
        <p className="text-center text-gray-500">Você ainda não favoritou nenhum filme.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <div key={movie.id} className="border rounded p-2 bg-white shadow text-center">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w185${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-auto mb-2"
                />
              ) : (
                <div className="w-full h-[200px] bg-gray-200 flex items-center justify-center text-gray-500 text-sm mb-2">
                  Sem imagem
                </div>
              )}
              <h2 className="text-sm font-semibold truncate">{movie.title}</h2>
              <p className="text-xs text-gray-600">{movie.release_date?.slice(0, 4)}</p>
              <Link
                to={`/details/${movie.id}`}
                className="text-blue-500 hover:underline text-xs mt-1 inline-block"
              >
                <button className="!bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Ver detalhes</button>
              </Link>
              <button
                onClick={() => handleRemove(movie.id)}
                className="mt-2 text-red-500 text-xs hover:underline"
              >
                Remover
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}
