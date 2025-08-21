// src/app/page.tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="bg-white rounded-xl p-6 shadow-md max-w-3xl">
        <h1 className="text-5xl font-extrabold text-purple-700 mb-4">
          Suplementos Belo Surto
        </h1>

        <p className="text-xl text-gray-700 mb-6 leading-relaxed">
          A loja perfeita para quem busca{' '}
          <span className="text-purple-600 font-semibold">
            performance, saúde e estilo de vida ativo
          </span>
          . Nossos suplementos são escolhidos a dedo para trazer os melhores resultados a você.
        </p>

        <Link
          href="/produtos"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-md text-lg font-medium transition"
        >
          Ver Produtos
        </Link>
      </div>
    </div>
  );
}



   