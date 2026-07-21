"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart } = useCart();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  async function finalizarCompra() {
    if (!nome || !email || !whatsapp) {
      alert("Preencha todos os campos.");
      return;
    }

    if (cart.length === 0) {
      alert("Seu carrinho está vazio.");
      return;
    }

    try {
      setLoading(true);

      const resposta = await fetch("/api/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          email,
          whatsapp,
          produtos: cart,
          valor_total: total,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        alert("Erro ao salvar o pedido.");
        console.error(dados);
        return;
      }

      // Cria o checkout no PagBank
const pagamento = await fetch("/api/pagbank/checkout", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    pedidoId: dados.pedidoId,
    produtos: cart,
  }),
});

const checkout = await pagamento.json();

if (!pagamento.ok) {
  console.error(checkout);
  alert("Erro ao iniciar o pagamento.");
  return;
}

if (!checkout.checkoutUrl) {
  alert("O PagBank não retornou a URL de pagamento.");
  console.error(checkout);
  return;
}

// Redireciona para o PagBank
window.location.href = checkout.checkoutUrl;

    } catch (error) {
      console.error(error);
      alert("Erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        Finalizar Compra
      </h1>

      <div className="space-y-4">

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          className="w-full border rounded-lg p-3"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border rounded-lg p-3"
          placeholder="WhatsApp"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
        />

      </div>

      <div className="mt-8 border-t pt-6">

        <h2 className="text-xl font-semibold mb-4">
          Resumo do Pedido
        </h2>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between py-2"
          >
            <span>
              {item.name} x {item.quantidade}
            </span>

            <span>
              R$ {(item.preco * item.quantidade).toFixed(2)}
            </span>
          </div>
        ))}

        <div className="flex justify-between mt-6 text-2xl font-bold">
          <span>Total</span>
          <span>R$ {total.toFixed(2)}</span>
        </div>

        <button
          onClick={finalizarCompra}
          disabled={loading}
          className="w-full mt-8 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold text-lg"
        >
          {loading ? "Processando..." : "Finalizar Compra"}
        </button>

      </div>

    </div>
  );
}