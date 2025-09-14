import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

interface Movie {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
}

export default function Home() {
  const [query, setQuery] = useState<string>('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchMovies = async () => {
    setLoading(true);
    setError('');
    try {
      const endpoint = query ? '/search/movie' : '/movie/popular';
      const response = await api.get(endpoint, {
        params: { query, page },
      });
      setMovies(response.data.results);
      setTotalPages(response.data.total_pages);
    } catch (err) {
      setError('Erro ao buscar filmes. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [page]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchMovies();
  };

  return (
    <>
      <Navbar />
      <div className="p-4 max-w-6xl mx-auto pt-20">
        <h1 className="text-2xl font-bold mb-4">
          {query ? 'Resultados da Busca' : 'Filmes Populares'} 
        </h1>

        <form onSubmit={handleSearch} className="flex gap- mb-6">
          <input
            type="text"
            placeholder="Digite o nome do filme"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 p-2 border rounded"
          />
          <button
            type="submit"
            className="!bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            disabled={!query.trim()}
          >
            Buscar
          </button>
        </form>

        {loading && <p>Carregando...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <div key={movie.id} className="border rounded p-2 bg-white shadow hover:shadow-lg transition">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-auto mb-2"
                />
              ) : (
                <div className="w-full h-[300px] bg-gray-200 flex items-center justify-center text-gray-500">
                  Sem imagem
                </div>
              )}
              <h2 className="text-lg font-semibold">{movie.title}</h2>
              <p className="text-sm text-gray-600">{movie.release_date?.slice(0, 4)}</p>
              <Link
                to={`/details/${movie.id}`}
                className="text-blue-500 hover:underline text-sm mt-2 inline-block"
              >
                <button className="!bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Ver detalhes</button>
              </Link>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
            >
              ← Anterior
            </button>
            <span>Página {page} de {totalPages}</span>
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
            >
              Próxima →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
