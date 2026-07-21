"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  User,
  Search,
  Menu,
} from "lucide-react";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cart } = useCart();

  const totalItens = cart.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-yellow-600/20 shadow-xl">

      {/* Barra Superior */}
      <div className="container mx-auto px-6 h-24 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/logo-gartmusic.png"
            alt="Studio Gartmusic"
            width={260}
            height={80}
            priority
            className="w-auto h-16 lg:h-20"
          />
        </Link>

        {/* Pesquisa */}
        <div className="hidden md:flex flex-1 max-w-2xl">

          <div className="flex items-center w-full bg-[#111] border border-yellow-600/20 rounded-full px-5 h-14">

            <Search
              size={22}
              className="text-yellow-500"
            />

            <input
              type="text"
              placeholder="Pesquisar artistas, músicas e estilos..."
              className="bg-transparent outline-none px-4 w-full text-white placeholder:text-gray-500"
            />

          </div>

        </div>

        {/* Ícones */}
        <div className="hidden lg:flex items-center gap-10">

          <Link
            href="/favoritos"
            className="flex flex-col items-center text-white hover:text-yellow-400 transition"
          >
            <Heart size={24} />
            <span className="text-xs mt-1">
              Favoritos
            </span>
          </Link>

          <Link
            href="/login"
            className="flex flex-col items-center text-white hover:text-yellow-400 transition"
          >
            <User size={24} />
            <span className="text-xs mt-1">
              Entrar
            </span>
          </Link>

          <Link
            href="/carrinho"
            className="relative flex flex-col items-center text-white hover:text-yellow-400 transition"
          >
            <ShoppingCart size={26} />

            <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
  {totalItens}
</span>

            <span className="text-xs mt-1">
              Carrinho
            </span>

          </Link>

        </div>

        {/* Menu Mobile */}
        <button className="lg:hidden text-white">
          <Menu size={30} />
        </button>

      </div>

      {/* Menu */}
      <nav className="hidden lg:block border-t border-yellow-600/10">

        <div className="container mx-auto">

          <ul className="flex justify-center">

            {[
              "INÍCIO",
              "FORRÓ",
              "SERTANEJO",
              "GOSPEL",
              "ARROCHA",
              "PISEIRO",
              "POP",
              "MPB",
              "AXÉ",
              "PROMOÇÕES",
              "CONTATO",
            ].map((item) => (
              <li key={item}>
                <Link
                  href="/"
                  className="px-8 py-5 block text-sm font-semibold text-white hover:bg-yellow-600 hover:text-black transition-all duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}

          </ul>

        </div>

      </nav>

    </header>
  );
}