"use client";

import { useState } from "react";

type Props = {
  onSubmit: (data: {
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
  }) => Promise<void>;
};

export default function ProductForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [artista, setArtista] = useState("");
  const [categoria, setCategoria] = useState("Forró");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");

  const [destaque, setDestaque] = useState(false);
  const [ativo, setAtivo] = useState(true);

  const [imagem, setImagem] = useState<File | null>(null);
  const [mp3, setMp3] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [arquivo, setArquivo] = useState<File | null>(null);

  async function enviar() {
    await onSubmit({
      name,
      artista,
      categoria,
      preco: Number(preco),
      descricao,
      destaque,
      ativo,
      imagem,
      mp3,
      video,
      arquivo,
    });

    setName("");
    setArtista("");
    setCategoria("Forró");
    setPreco("");
    setDescricao("");

    setImagem(null);
    setMp3(null);
    setVideo(null);
    setArquivo(null);

    setDestaque(false);
    setAtivo(true);
  }

  return (
  <div
    style={{
      background: "#ffffff",
      color: "#000000",
      padding: "30px",
      borderRadius: "12px",
      border: "2px solid red",
      marginBottom: "30px",
    }}
  >

 <input
  value={name}
  onChange={(e) => setName(e.target.value)}
  placeholder="Nome do VS"
  style={{
    width: "100%",
    padding: "12px",
    border: "2px solid blue",
    background: "white",
    color: "black",
    marginBottom: "15px",
  }}
/>

      <input
        className="w-full border rounded-lg p-3"
        placeholder="Artista"
        value={artista}
        onChange={(e)=>setArtista(e.target.value)}
      />

      <select
        className="w-full border rounded-lg p-3"
        value={categoria}
        onChange={(e)=>setCategoria(e.target.value)}
      >
        <option>Forró</option>
        <option>Piseiro</option>
        <option>Sertanejo</option>
        <option>Pop</option>
        <option>Gospel</option>
      </select>

      <input
        className="w-full border rounded-lg p-3"
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e)=>setPreco(e.target.value)}
      />

      <textarea
        className="w-full border rounded-lg p-3 h-32"
        placeholder="Descrição"
        value={descricao}
        onChange={(e)=>setDescricao(e.target.value)}
      />

      <div>
        <label className="font-semibold">
          Capa
        </label>

        <input
          className="mt-2"
          type="file"
          accept="image/*"
          onChange={(e)=>setImagem(e.target.files?.[0] || null)}
        />
      </div>

      <div>
        <label className="font-semibold">
          Demo MP3
        </label>

        <input
          className="mt-2"
          type="file"
          accept="audio/*"
          onChange={(e)=>setMp3(e.target.files?.[0] || null)}
        />
      </div>

      <div>
        <label className="font-semibold">
          Demo Vídeo
        </label>

        <input
          className="mt-2"
          type="file"
          accept="video/*"
          onChange={(e)=>setVideo(e.target.files?.[0] || null)}
        />
      </div>

      <div>
        <label className="font-semibold">
          Arquivo VS (.zip)
        </label>

        <input
          className="mt-2"
          type="file"
          accept=".zip"
          onChange={(e)=>setArquivo(e.target.files?.[0] || null)}
        />
      </div>

      <label className="flex gap-2">
        <input
          type="checkbox"
          checked={destaque}
          onChange={(e)=>setDestaque(e.target.checked)}
        />

        Produto em destaque
      </label>

      <label className="flex gap-2">
        <input
          type="checkbox"
          checked={ativo}
          onChange={(e)=>setAtivo(e.target.checked)}
        />

        Produto ativo
      </label>

      <button
        onClick={enviar}
        className="w-full bg-green-600 text-white rounded-lg py-3 font-bold hover:bg-green-700"
      >
        Salvar Produto
      </button>

    </div>
  );
}