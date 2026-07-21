export interface Produto {
  id?: number;

  name: string;

  artista: string;

  categoria: string;

  preco: number;

  descricao: string;

  imagem: string;

  mp3_demo: string;

  video_demo: string;

  arquivo_vs: string;

  destaque: boolean;

  ativo: boolean;

  created_at?: string;
}