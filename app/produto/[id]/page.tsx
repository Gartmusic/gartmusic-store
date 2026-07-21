import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { getPublicUrl } from "@/lib/storage";
import AddToCartButton from "@/components/AddToCartButton";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProdutoPage({
  params,
}: Props) {
  const { id } = await params;

  const { data: produto } = await supabase
    .from("produtos")
    .select("*")
    .eq("id", id)
    .single();

  if (!produto) {
    notFound();
  }

  const imagem = getPublicUrl(
    "product-images",
    produto.imagem
  );

  return (
    <>
      <Header />

      <main className="bg-[#080808] min-h-screen">

        <div className="container mx-auto px-6 py-10">

          <Link
            href="/"
            className="text-yellow-400 hover:text-yellow-300 inline-flex items-center gap-2 mb-8"
          >
            <ArrowLeft size={20} />
            Voltar para a loja
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">

            <div className="rounded-2xl overflow-hidden border border-yellow-500/20">

              <Image
                src={imagem}
                alt={produto.name}
                width={700}
                height={700}
                className="w-full"
              />

            </div>

            <div>

              <span className="bg-yellow-500 text-black px-4 py-2 rounded-full font-bold">
                {produto.categoria}
              </span>

              <h1 className="text-5xl font-black text-white mt-6">
                {produto.name}
              </h1>

              <h2 className="text-2xl text-gray-300 mt-3">
                {produto.artista}
              </h2>

              <p className="text-gray-400 mt-8 leading-8">
                {produto.descricao}
              </p>

              <div className="mt-10">

                <p className="text-gray-400">
                  Valor
                </p>

                <h3 className="text-5xl font-black text-yellow-400">
                  R$ {Number(produto.preco).toFixed(2)}
                </h3>

              </div>
              <div className="mt-8">
  <AddToCartButton
    produto={{
      id: produto.id,
      name: produto.name,
      artista: produto.artista,
      preco: Number(produto.preco),
      imagem: produto.imagem,
    }}
  />
</div>

            </div>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
}