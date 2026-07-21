import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("Webhook PagBank:", body);

    const transacaoId =
      body?.charges?.[0]?.id ||
      body?.id ||
      body?.reference_id;

    if (!transacaoId) {
      return NextResponse.json(
        { error: "Transação não encontrada." },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin
      .from("pedidos")
      .update({
        status: "PAGO",
      })
      .eq("transacao_id", transacaoId);

    if (error) {
      console.error(error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Erro interno."
      },
      {
        status: 500
      }
    );
  }
}