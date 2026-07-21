"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { uploadFile } from "@/lib/storage";
import ProductForm from "@/components/admin/ProductForm";
import ProductList from "@/components/admin/ProductList";
import { Produto } from "@/types/produto";

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  async function carregarProdutos() {
    const { data, error } = await supabase
      .from("produtos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setProdutos(data || []);
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function salvarProduto(data: {
    name: string;
    artista: string;
    categoria: string;
    preco: number;
    descricao: string;
    destaque: boolean;
    ativo: boolean;
    imagem: File | null;
    mp3: File | null;
    video: File | null;
    arquivo: File | null;
  }) {
    try {
      let imagem = "";
      let mp3 = "";
      let video = "";
      let arquivo = "";

      if (data.imagem) {
        imagem = await uploadFile("product-images", data.imagem);
      }

      if (data.mp3) {
        mp3 = await uploadFile("demo-mp3", data.mp3);
      }

      if (data.video) {
        video = await uploadFile("demo-videos", data.video);
      }

      if (data.arquivo) {
        arquivo = await uploadFile("downloads", data.arquivo);
      }

      const { error } = await supabase
        .from("produtos")
        .insert({
          name: data.name,
          artista: data.artista,
          categoria: data.categoria,
          preco: data.preco,
          descricao: data.descricao,
          imagem,
          mp3_demo: mp3,
          video_demo: video,
          arquivo_vs: arquivo,
          destaque: data.destaque,
          ativo: data.ativo,
        });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Produto cadastrado com sucesso!");

      carregarProdutos();

    } catch (e: any) {
      console.error(e);

      if (e instanceof Error) {
        alert(e.message);
      } else {
        alert("Erro ao enviar arquivos.");
      }
    }
  }
    async function excluirProduto(id: number) {
    if (!confirm("Deseja excluir este produto?")) return;

    const { error } = await supabase
      .from("produtos")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    carregarProdutos();
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Painel Administrativo
      </h1>

      <ProductForm onSubmit={salvarProduto} />

      <div className="mt-10">
        <ProductList
          produtos={produtos}
          onDelete={excluirProduto}
        />
      </div>
    </div>
  );
}