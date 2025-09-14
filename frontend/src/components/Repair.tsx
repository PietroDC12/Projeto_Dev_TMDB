import { Link } from 'react-router-dom';

export default function Repair() {
    return (
        <div className="pt-20 p-4 text-center">
            <h1 className="text-2xl font-bold mb-4">Página em atualização</h1>
            <p className="text-gray-600">Esta funcionalidade ainda está sendo desenvolvida. Volte em breve!</p>
            <Link to="/" >
                <button className="!bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-900 transition">Voltar</button>
            </Link>
        </div>
    );
}