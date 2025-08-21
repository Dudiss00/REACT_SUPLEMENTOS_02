// src/app/contato/page.tsx
'use client';

import { useState } from 'react';

export default function ContatoPage() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(`Mensagem enviada!\nNome: ${form.nome}\nEmail: ${form.email}\nMensagem: ${form.mensagem}`);
    setForm({ nome: '', email: '', mensagem: '' });
  }

  return (
    <section className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-purple-700 text-center">Contato</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="flex flex-col font-semibold text-purple-800">
          Nome
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            required
            className="mt-1 p-3 border-2 border-purple-400 rounded-lg focus:outline-none focus:border-purple-600 text-lg"
            placeholder="Seu nome"
          />
        </label>

        <label className="flex flex-col font-semibold text-purple-800">
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="mt-1 p-3 border-2 border-purple-400 rounded-lg focus:outline-none focus:border-purple-600 text-lg"
            placeholder="seu@email.com"
          />
        </label>

        <label className="flex flex-col font-semibold text-purple-800">
          Mensagem
          <textarea
            name="mensagem"
            value={form.mensagem}
            onChange={handleChange}
            required
            rows={5}
            className="mt-1 p-3 border-2 border-purple-400 rounded-lg focus:outline-none focus:border-purple-600 resize-none text-lg"
            placeholder="Escreva sua mensagem aqui"
          />
        </label>

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 transition text-white py-3 rounded text-lg font-semibold"
        >
          Enviar Mensagem
        </button>
      </form>
    </section>
  );
}

