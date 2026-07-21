import Sidebar from "./admin-components/Sidebar";

export default function AdminPage() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          background: "#f3f4f6",
          padding: "40px",
        }}
      >
        <h1>Painel Administrativo</h1>

        <h2>Dashboard</h2>

        <p>💰 Vendas Hoje: R$ 0,00</p>
        <p>📦 Produtos: 0</p>
        <p>👥 Clientes: 0</p>
        <p>⬇ Downloads: 0</p>
      </main>
    </div>
  );
}