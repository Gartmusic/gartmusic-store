import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategoryMenu from "@/components/CategoryMenu";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: produtos } = await supabase
    .from("produtos")
    .select("*")
    .eq("ativo", true)
    .order("created_at", { ascending: false });

  return (
    <>
      <Header />

      <HeroBanner />

      <CategoryMenu />

      <main className="bg-[#0b0b0b]">

        {/* LANÇAMENTOS */}
        <section className="container mx-auto px-6 py-16">

          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-yellow-500 font-semibold">
                NOVIDADES
              </span>

              <h2 className="text-4xl font-black text-white">
                🔥 Lançamentos
              </h2>
            </div>

            <a
              href="/produtos"
              className="text-yellow-400 hover:text-yellow-300"
            >
              Ver todos →
            </a>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
            {produtos?.slice(0, 4).map((produto: any) => (
              <ProductCard
                key={produto.id}
                {...produto}
              />
            ))}
          </div>

        </section>

        {/* MAIS VENDIDOS */}
        <section className="container mx-auto px-6 py-16 border-t border-white/10">

          <div className="mb-8">
            <span className="text-yellow-500 font-semibold">
              DESTAQUES
            </span>

            <h2 className="text-4xl font-black text-white">
              ⭐ Mais Vendidos
            </h2>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
            {produtos?.slice(0, 4).map((produto: any) => (
              <ProductCard
                key={`destaque-${produto.id}`}
                {...produto}
              />
            ))}
          </div>

        </section>

        {/* TODOS OS PRODUTOS */}

        <section className="container mx-auto px-6 py-16 border-t border-white/10">

          <div className="mb-8">
            <span className="text-yellow-500 font-semibold">
              CATÁLOGO
            </span>

            <h2 className="text-4xl font-black text-white">
              🎵 Todos os VS
            </h2>

            <p className="text-gray-400 mt-2">
              Encontre VS Multitracks profissionais para diversos estilos musicais.
            </p>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
            {produtos?.map((produto: any) => (
              <ProductCard
                key={`catalogo-${produto.id}`}
                {...produto}
              />
            ))}
          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}