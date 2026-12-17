import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('PokéStore | Página não encontrada');

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Página não encontrada
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Esse tipo de Pokémon ainda não tem uma vitrine na loja.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 px-5 py-2.5 rounded-xl bg-[#2b3746] hover:bg-[#374658] text-white text-sm font-semibold transition"
        >
          Voltar para a loja
        </Link>
      </div>
    </main>
  );
}
