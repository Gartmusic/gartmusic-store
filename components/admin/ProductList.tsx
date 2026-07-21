"use client";

import { Produto } from "@/types/produto";
import { getPublicUrl } from "@/lib/storage";

type Props = {
  produtos: Produto[];
  onDelete: (id: number) => void;
  onEdit?: (produto: Produto) => void;
};

export default function ProductList({
  produtos,
  onDelete,
  onEdit,
}: Props) {
  if (produtos.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
        Nenhum produto cadastrado.
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {produtos.map((produto) => (
        <div
          key={produto.id}
          className="bg-white rounded-xl shadow p-5 flex gap-5"
        >
          <img
            src={
              produto.imagem
                ? getPublicUrl("product-images", produto.imagem)
                : "/sem-imagem.png"
            }
            alt={produto.name}
            className="w-32 h-32 rounded-lg object-cover border"
          />

          <div className="flex-1">

            <h2 className="text-xl font-bold">
              {produto.name}
            </h2>

            <p className="text-gray-600">
              {produto.artista}
            </p>

            <p className="mt-2">
              Categoria:
              <strong> {produto.categoria}</strong>
            </p>

            <p>
              Preço:
              <strong className="text-green-600">
                {" "}
                R$ {produto.preco.toFixed(2)}
              </strong>
            </p>

            <div className="flex gap-2 mt-4">

              <button
                onClick={() => onEdit?.(produto)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Editar
              </button>

              <button
                onClick={() => onDelete(produto.id!)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Excluir
              </button>

            </div>

          </div>
        </div>
      ))}
    </div>
  );
}