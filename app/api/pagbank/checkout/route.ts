import { NextResponse } from "next/server";
import { PAGBANK_API, PAGBANK_TOKEN } from "@/lib/pagbank";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  try {
    const { pedidoId, produtos } = await req.json();
console.log("Produtos recebidos:", produtos);

    const items = produtos.map((item: any) => ({
    
      reference_id: String(item.id),
      name: item.name,
      quantity: item.quantidade,
      unit_amount: Math.round(Number(item.preco) * 100),
    }));

    console.log("Items enviados ao PagBank:", items);

    const response = await fetch(`${PAGBANK_API}/checkouts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${PAGBANK_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        reference_id: `PEDIDO_${pedidoId}`,
        items,
        
      
        ],
      }),
    });

    const data = await response.json();

console.log("Status PagBank:", response.status);
console.log("Resposta PagBank:", JSON.stringify(data, null, 2));

if (!response.ok) {
  return NextResponse.json(
    {
      status: response.status,
      error: data,
    },
    { status: response.status }
  );
}

    // Procura o link de pagamento
    const payLink = data.links?.find(
      (link: any) => link.rel === "PAY"
    );

    // Guarda a resposta completa temporariamente como identificação
    await supabaseAdmin
      .from("pedidos")
      .update({
        transacao_id: data.id ?? data.reference_id ?? `PEDIDO_${pedidoId}`,
      })
      .eq("id", pedidoId);

    return NextResponse.json({
      checkoutUrl: payLink?.href,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Erro ao criar checkout." },
      { status: 500 }
    );
  }
}