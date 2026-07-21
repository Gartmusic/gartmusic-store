"use client";

import Link from "next/link";
import {
  ShoppingCart,
  Play,
  MessageCircle,
  Music,
  ShieldCheck,
  Download,
  Lock,
  Headphones,
} from "lucide-react";

export default function HeroBanner() {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/hero-banner.jpg')",
      }}
    >
      {/* Escurece o fundo */}
      <div className="absolute inset-0 bg-black/65"></div>

      <div className="relative container mx-auto px-6 py-24">

        <div className="max-w-3xl">

          <span className="inline-block bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 px-4 py-2 rounded-full text-sm font-semibold">
            VS Multitracks Profissionais
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-black text-white leading-tight">
            Qualidade de Estúdio
            <span className="block text-yellow-400">
              para elevar o nível do seu show
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-2xl">
            Multitracks produzidos com qualidade profissional para bandas,
            igrejas, artistas e músicos que procuram excelência ao vivo.
          </p>

          {/* Botões */}
          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/produtos"
              className="flex items-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl transition"
            >
              <ShoppingCart size={22} />
              Comprar Agora
            </Link>

            <Link
              href="/produtos"
              className="flex items-center gap-3 border border-white/30 hover:border-yellow-500 hover:text-yellow-400 text-white px-8 py-4 rounded-xl transition"
            >
              <Play size={22} />
              Ouvir Prévias
            </Link>

            <Link
              href="https://wa.me/5582988861286"
              target="_blank"
              className="flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-xl transition"
            >
              <MessageCircle size={22} />
              WhatsApp
            </Link>

          </div>

        </div>

        {/* Barra de Benefícios */}

        <div className="mt-20 rounded-2xl border border-yellow-500/20 bg-black/70 backdrop-blur">

          <div className="grid grid-cols-2 lg:grid-cols-5">

            <div className="p-6 text-center border-b lg:border-b-0 lg:border-r border-yellow-500/10">
              <Music className="mx-auto text-yellow-400 mb-3" size={30} />
              <h3 className="font-bold text-white">
                +500 VS
              </h3>
              <p className="text-sm text-gray-400">
                Disponíveis
              </p>
            </div>

            <div className="p-6 text-center border-b lg:border-b-0 lg:border-r border-yellow-500/10">
              <ShieldCheck className="mx-auto text-yellow-400 mb-3" size={30} />
              <h3 className="font-bold text-white">
                Qualidade
              </h3>
              <p className="text-sm text-gray-400">
                Estúdio Profissional
              </p>
            </div>

            <div className="p-6 text-center border-b lg:border-b-0 lg:border-r border-yellow-500/10">
              <Download className="mx-auto text-yellow-400 mb-3" size={30} />
              <h3 className="font-bold text-white">
                Download
              </h3>
              <p className="text-sm text-gray-400">
                Automático
              </p>
            </div>

            <div className="p-6 text-center border-b lg:border-b-0 lg:border-r border-yellow-500/10">
              <Lock className="mx-auto text-yellow-400 mb-3" size={30} />
              <h3 className="font-bold text-white">
                Compra
              </h3>
              <p className="text-sm text-gray-400">
                100% Segura
              </p>
            </div>

            <div className="p-6 text-center">
              <Headphones className="mx-auto text-yellow-400 mb-3" size={30} />
              <h3 className="font-bold text-white">
                Suporte
              </h3>
              <p className="text-sm text-gray-400">
                Especializado
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}