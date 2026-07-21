"use client";

import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

interface Props {
  produto: {
    id: number;
    name: string;
    artista: string;
    preco: number;
    imagem: string;
  };
}

export default function AddToCartButton({ produto }: Props) {
  const { addToCart } = useCart();
  const router = useRouter();

  function handleClick() {
    addToCart({
      ...produto,
      quantidade: 1,
    });

    router.push("/carrinho");
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center justify-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-5 rounded-xl transition"
    >
      <ShoppingCart size={22} />
      Comprar Agora
    </button>
  );
}