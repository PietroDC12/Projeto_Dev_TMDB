import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md w-full">
      {/* Logo ou título */}
      <div className="text-xl font-bold">
        <Link to="/">Portal TMDB</Link>
      </div>

      {/* Links de navegação */}
      <ul className="flex gap-6 text-sm font-medium">
        <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
        <li><Link to="/filmes" className="hover:text-blue-400">Filmes</Link></li>
        <li><Link to="/series" className="hover:text-blue-400">Séries</Link></li>
        <li><Link to="/novidades" className="hover:text-blue-400">Novidades</Link></li>
        <li><Link to="/favorites" className="hover:text-blue-400">Favoritos</Link></li>
      </ul>

      {/* Botões de autenticação */}
      <div className="flex gap-3">
        <Link to="/login">
        <button className="bg-transparent border text-black border-white px-3 py-1 rounded hover:bg-white hover:text-red-900 transition">
          Login
        </button>
        </Link>
        <Link to="/registro">
        <button className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-500 transition">
          Inscrever-se
        </button>
        </Link>
      </div>
    </nav>
  );
}
