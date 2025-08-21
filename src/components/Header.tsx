// src/components/Header.tsx
'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-purple-900 text-white shadow-md">
      <nav className="container mx-auto flex justify-between items-center py-5 px-6">
        <Link href="/" className="text-3xl font-extrabold hover:text-purple-300 transition">
          Belo Surto
        </Link>

        <ul className="flex space-x-8 font-semibold text-lg">
          <li>
            <Link href="/produtos" className="hover:text-purple-300 transition">
              Produtos
            </Link>
          </li>
          <li>
            <Link href="/carrinho" className="hover:text-purple-300 transition">
              Carrinho
            </Link>
          </li>
          <li>
            <Link href="/sobre" className="hover:text-purple-300 transition">
              Sobre
            </Link>
          </li>
          <li>
            <Link href="/contato" className="hover:text-purple-300 transition">
              Contato
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}


