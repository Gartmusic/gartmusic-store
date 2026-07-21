import { supabase } from "./supabase";

export async function uploadFile(
  bucket: string,
  file: File
): Promise<string> {
  const extensao = file.name.split(".").pop();

  const nomeArquivo =
    `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${extensao}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(nomeArquivo, file);

  if (error) {
    throw error;
  }

  return nomeArquivo;
}

export function getPublicUrl(
  bucket: string,
  path: string
): string {
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);

  return data.publicUrl;
}