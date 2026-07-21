"use client";

import Link from "next/link";

const categorias = [
  {
    nome: "Forró",
    slug: "forro",
    emoji: "🪗",
  },
  {
    nome: "Piseiro",
    slug: "piseiro",
    emoji: "🔥",
  },
  {
    nome: "Sertanejo",
    slug: "sertanejo",
    emoji: "🤠",
  },
  {
    nome: "Gospel",
    slug: "gospel",
    emoji: "🙏",
  },
  {
    nome: "Pop",
    slug: "pop",
    emoji: "🎤",
  },
  {
    nome: "Arrocha",
    slug: "arrocha",
    emoji: "❤️",
  },
  {
    nome: "Pagode",
    slug: "pagode",
    emoji: "🥁",
  },
  {
    nome: "Packs",
    slug: "packs",
    emoji: "📦",
  },
];

export default function CategoryMenu() {
  return (
    <section className="py-10">
      <div className="container mx-auto px-6">

        <h2 className="text-3xl font-bold mb-8">
          Navegue por Categoria
        </h2>

        <div className="flex flex-wrap gap-4">

          {categorias.map((categoria) => (
            <Link
              key={categoria.slug}
              href={`/categoria/${categoria.slug}`}
              className="
                bg-slate-900
                hover:bg-green-600
                border
                border-slate-700
                hover:border-green-500
                rounded-xl
                px-6
                py-4
                transition
                font-semibold
                flex
                items-center
                gap-3
                hover:scale-105
              "
            >
              <span className="text-2xl">
                {categoria.emoji}
              </span>

              {categoria.nome}
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}