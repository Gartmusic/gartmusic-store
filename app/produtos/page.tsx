import { supabase } from "@/lib/supabase";

export default async function Produtos() {
  const { data: produtos, error } = await supabase
    .from("produtos")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return (
      <div style={{ padding: 40 }}>
        <h1>Erro ao carregar produtos</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px",
        background: "#0f172a",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "42px",
        }}
      >
        🎵 VS G.artmusic
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
          gap: "25px",
        }}
      >
        {produtos?.map((produto) => (
          <div
            key={produto.id}
            style={{
              background: "#1e293b",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0,0,0,.4)",
            }}
          >
            <img
              src={produto.imagem || "https://placehold.co/600x400?text=VS+G.artmusic"}
              alt={produto.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px" }}>
              <h2>{produto.name}</h2>

              <p>🎤 {produto.artista}</p>

              <p>🎵 {produto.categoria}</p>

              <h3
                style={{
                  color: "#22c55e",
                  fontSize: "28px",
                }}
              >
                R$ {produto.preco}
              </h3>

              <button
                style={{
                  width: "100%",
                  padding: "14px",
                  background: "#16a34a",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "18px",
                  cursor: "pointer",
                  marginTop: "15px",
                }}
              >
                🛒 Comprar Agora
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}