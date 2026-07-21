import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { nome, email, whatsapp, produtos, valor_total } = body;

    const { data, error } = await supabaseAdmin
      .from("pedidos")
      .insert([
        {
          nome,
          email,
          whatsapp,
          produtos,
          valor_total,
          status: "PENDENTE",
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      pedido: data,
      pedidoId: data.id,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}