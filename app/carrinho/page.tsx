"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CarrinhoPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#080808] text-white">
        <div className="container mx-auto px-6 py-10">

          <h1 className="text-4xl font-black mb-8">
            Meu Carrinho
          </h1>

          {cart.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold">
                Seu carrinho está vazio
              </h2>

              <Link
                href="/"
                className="inline-block mt-8 bg-yellow-500 text-black font-bold px-8 py-4 rounded-xl"
              >
                Continuar comprando
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#111] rounded-xl p-6 flex justify-between items-center"
                  >
                    <div>
                      <h2 className="text-2xl font-bold">
                        {item.name}
                      </h2>

                      <p className="text-gray-400">
                        {item.artista}
                      </p>

                      <p className="text-yellow-400 mt-2">
                        R$ {item.preco.toFixed(2)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-600 px-5 py-2 rounded-lg"
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-gray-700 pt-8">
                <h2 className="text-3xl font-black">
                  Total: R$ {total.toFixed(2)}
                </h2>

                <div className="flex gap-4 mt-8">

                  <button
                    onClick={clearCart}
                    className="bg-gray-700 px-6 py-3 rounded-xl"
                  >
                    Limpar Carrinho
                  </button>

                  <button
                    className="bg-yellow-500 text-black font-bold px-8 py-3 rounded-xl"
                  >
                    Finalizar Compra
                  </button>

                </div>
              </div>
            </>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}