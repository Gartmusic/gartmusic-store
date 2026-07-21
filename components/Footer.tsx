import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-20">
      <div className="container mx-auto px-6 py-12">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold text-green-500">
              VS G.artmusic
            </h2>

            <p className="text-slate-400 mt-4 leading-7">
              Os melhores VS Multitracks do Brasil para bandas,
              igrejas, artistas e músicos profissionais.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">
              Categorias
            </h3>

            <ul className="space-y-2 text-slate-400">
              <li><Link href="/categoria/forro">Forró</Link></li>
              <li><Link href="/categoria/piseiro">Piseiro</Link></li>
              <li><Link href="/categoria/sertanejo">Sertanejo</Link></li>
              <li><Link href="/categoria/gospel">Gospel</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">
              Atendimento
            </h3>

            <ul className="space-y-2 text-slate-400">
              <li>WhatsApp</li>
              <li>Email</li>
              <li>Suporte</li>
              <li>Política de Privacidade</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">
              Redes Sociais
            </h3>

            <div className="space-y-2 text-slate-400">
              <p>Instagram</p>
              <p>YouTube</p>
              <p>Facebook</p>
              <p>TikTok</p>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
          © {new Date().getFullYear()} VS G.artmusic. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}