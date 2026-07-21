"use client";

import Link from "next/link";
import { getPublicUrl } from "@/lib/storage";

interface ProductCardProps {
  id: number;
  name: string;
  artista: string;
  categoria: string;
  preco: number;
  imagem?: string;
  mp3_demo?: string;
  video_demo?: string;
}

export default function ProductCard({
  id,
  name,
  artista,
  categoria,
  preco,
  imagem,
  mp3_demo,
  video_demo,
}: ProductCardProps) {
  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-lg hover:shadow-green-600/20 hover:-translate-y-2 transition-all duration-300">

      <img
  src={
    imagem
      ? getPublicUrl("product-images", imagem)
      : "https://placehold.co/600x400?text=VS+G.artmusic"
  }
  alt={name}
  className="w-full h-60 object-cover"
/>

      <div className="p-5">

        <span className="inline-block bg-green-600/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          {categoria}
        </span>

        <h2 className="text-xl font-bold text-white">
          {name}
        </h2>

        <p className="text-slate-400 mt-1">
          🎤 {artista}
        </p>

        <div className="flex items-center gap-1 text-yellow-400 mt-3">
          ⭐⭐⭐⭐⭐
        </div>

        <h3 className="text-3xl font-bold text-green-500 mt-4">
          R$ {Number(preco).toFixed(2)}
        </h3>

        <div className="grid grid-cols-2 gap-3 mt-6">

          {mp3_demo ? (
  <audio controls className="col-span-2 w-full">
    <source
      src={getPublicUrl("demo-mp3", mp3_demo)}
      type="audio/mpeg"
    />
    Seu navegador não suporta áudio.
  </audio>
) : (
            <button
              disabled
              className="bg-slate-700 rounded-xl py-3 text-sm opacity-60"
            >
              🎧 Demo indisponível
            </button>
          )}

          {video_demo ? (
  <Link
    href={getPublicUrl("demo-videos", video_demo)}
    target="_blank"
    className="bg-red-600 hover:bg-red-700 rounded-xl py-3 text-center font-semibold transition"
  >
    🎬 Ver Vídeo
  </Link>
) : (
            <button
              disabled
              className="bg-slate-700 rounded-xl py-3 opacity-60"
            >
              🎬 Sem vídeo
            </button>
          )}

          <Link
            href={`/produto/${id}`}
            className="col-span-2 bg-green-600 hover:bg-green-700 rounded-xl py-4 text-center font-bold transition"
          >
            🛒 Comprar Agora
          </Link>

        </div>

      </div>

    </div>
  );
}