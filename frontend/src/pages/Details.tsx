import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { isFavorite, toggleFavorite } from '../utils/favorites';

interface Genre {
    id: number;
    name: string;
}

interface CastMember {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
}

interface CrewMember {
    id: number;
    name: string;
    job: string;
}

interface MovieDetails {
    id: number;
    title: string;
    overview: string;
    release_date: string;
    poster_path: string | null;
    vote_average: number;
    genres: Genre[];
    runtime: number;
    credits: {
        cast: CastMember[];
        crew: CrewMember[];
    };
}

export default function Details() {
    const { id } = useParams<{ id: string }>();
    const [movie, setMovie] = useState<MovieDetails | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const [favorited, setFavorited] = useState<boolean>(false);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await api.get(`/movie/${id}`, {
                    params: { append_to_response: 'credits' },
                });
                setMovie(response.data);
            } catch (err) {
                setError('Erro ao carregar detalhes do filme.');
            } finally {
                setLoading(false);
            }

        };


        fetchDetails();
    }, [id]);

    useEffect(() => {
        if (movie) {
            setFavorited(isFavorite(movie.id));
        }
    }, [movie]);

    if (loading) return <p className="pt-20 text-center">Carregando...</p>;
    if (error) return <p className="pt-20 text-center text-red-500">{error}</p>;
    if (!movie) return null;

    const director = movie.credits.crew.find((person) => person.job === 'Director');

    return (
        <>
            <Navbar />
            <div className="pt-20 p-4 max-w-5xl mx-auto">

                <div className="flex flex-col md:flex-row gap-6 mb-6">
                    {movie.poster_path && (
                        <img
                            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                            alt={movie.title}
                            className="rounded shadow-md"
                        />
                    )}
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
                        <p className="text-gray-600 mb-2">{movie.release_date} • {movie.runtime} min</p>
                        <p className="mb-4">{movie.overview}</p>
                        <p className="mb-2"><strong>Gêneros:</strong> {movie.genres.map(g => g.name).join(', ')}</p>
                        <p className="mb-2"><strong>Diretor:</strong> {director?.name || 'Desconhecido'}</p>
                        <p><strong>Avaliação:</strong> ⭐ {movie.vote_average.toFixed(1)} / 10</p>
                        <button
                            onClick={() => {
                                toggleFavorite(movie.id);
                                setFavorited(!favorited);
                            }}
                            className={`px-3 py-1 rounded text-white transition ${favorited ? '!bg-yellow-500' : '!bg-gray-600'
                                }`}
                        >
                            {favorited ? '★ Favorito' : '☆ Favoritar'}
                        </button>
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-4">Elenco Principal</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {movie.credits.cast.slice(0, 10).map((actor) => (
                        <div key={actor.id} className="text-center">
                            {actor.profile_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                                    alt={actor.name}
                                    className="rounded mb-2 mx-auto"
                                />
                            ) : (
                                <div className="w-full h-[200px] bg-gray-200 flex items-center justify-center text-gray-500 text-sm mb-2">
                                    Sem imagem
                                </div>
                            )}
                            <p className="text-sm font-semibold">{actor.name}</p>
                            <p className="text-xs text-gray-600">Interpretando {actor.character}</p>
                        </div>
                    ))}

                </div>

            </div>
        </>
    );
}
