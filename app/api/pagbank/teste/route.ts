import { NextResponse } from "next/server";

export async function GET() {
  const token = process.env.PAGBANK_TOKEN;

  if (!token) {
    return NextResponse.json({
      ok: false,
      erro: "PAGBANK_TOKEN não encontrado."
    });
  }

  return NextResponse.json({
    ok: true,
    mensagem: "Token encontrado com sucesso!",
    tamanho: token.length
  });
}