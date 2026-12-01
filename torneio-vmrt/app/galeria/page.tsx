import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, ArrowCircle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Galeria",
  description: "Álbuns de fotos de todas as edições do Torneio VMRT, de 2023 a 2026.",
};

type Album = { ano: number; tipo: "Interno" | "Externo"; imagem: string; link: string };

const albuns: Album[] = [
  { ano: 2026, tipo: "Externo", imagem: "/albums/10.jpg", link: "https://sesisenaispedu-my.sharepoint.com/:f:/r/personal/matheus_gsilva_portalsesisp_org_br/Documents/Torneio%20VMRT%202026/Externo?csf=1&web=1&e=0DY8KH" },
  { ano: 2026, tipo: "Interno", imagem: "/albums/9.jpg", link: "https://sesisenaispedu-my.sharepoint.com/:f:/g/personal/matheus_gsilva_portalsesisp_org_br/IgASruwONRVMRLBbTgzSZNTOAb4C8IKtpwRl5sr34oRq_RU?e=nLsJun" },
  { ano: 2025, tipo: "Externo", imagem: "/albums/2.png", link: "https://sesisenaispedu-my.sharepoint.com/:f:/g/personal/bruno_almeida35_portalsesisp_org_br/EkYDVxEPhsNCsjSShbzDY20BSOS9COmx8IgH1NgGrPliiQ?e=yq215V" },
  { ano: 2025, tipo: "Interno", imagem: "/albums/3.png", link: "https://sesisenaispedu-my.sharepoint.com/:f:/g/personal/bruno_almeida35_portalsesisp_org_br/EqD5N1pm8mNKgrCfTbxGiesBNpFBvKEvMFjGg11bBjYENw?e=u93KZC" },
  { ano: 2024, tipo: "Externo", imagem: "/albums/6.png", link: "https://photos.app.goo.gl/PNEv9LYFmi5kLXWy6" },
  { ano: 2024, tipo: "Interno", imagem: "/albums/7.png", link: "https://photos.app.goo.gl/g4LNZkgJz54L7Zr66" },
  { ano: 2023, tipo: "Interno", imagem: "/albums/8.png", link: "https://photos.app.goo.gl/WS5V7GMMHUcyTQRK6" },
];

function AlbumCard({ album, destaque = false }: { album: Album; destaque?: boolean }) {
  return (
    <a
      href={album.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir álbum do Torneio VMRT ${album.ano}, disputa ${album.tipo === "Interno" ? "interna" : "externa"} (abre em nova aba)`}
      className="reveal-tilt group block rounded-[2rem] bg-paper p-2 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(20,20,20,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem]">
        <Image
          src={album.imagem}
          alt=""
          fill
          sizes={destaque ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="img-drift object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex items-center justify-between gap-4 px-4 pb-3 pt-4">
        <div>
          <p className="display tabular text-2xl font-extrabold">{album.ano}</p>
          <p className="text-sm text-ink/60">Disputa {album.tipo === "Interno" ? "interna" : "externa"}</p>
        </div>
        <ArrowCircle tone={destaque ? "brand" : "outline"} diagonal />
      </div>
    </a>
  );
}

export default function Galeria() {
  const recentes = albuns.filter((a) => a.ano === albuns[0].ano);
  const anteriores = albuns.filter((a) => a.ano !== albuns[0].ano);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-white md:px-14 md:py-20">
        <span aria-hidden="true" className="pattern-hex hex-drift fade-up absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-50" />
        <div className="rise max-w-3xl space-y-6">
          <Eyebrow tone="dark">Galeria</Eyebrow>
          <h1 className="text-5xl font-extrabold leading-[0.95] md:text-7xl">
            Cada edição, <span className="text-brand">rodada por rodada.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/75">
            A tensão antes da largada, o robô que acertou a missão no último
            segundo, a comemoração no palco. Os álbuns completos de todas as
            edições do Torneio VMRT estão aqui.
          </p>
        </div>
      </section>

      <section className="pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold md:text-4xl">Mais recentes</h2>
          <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold">{albuns[0].ano}</span>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {recentes.map((a) => (
            <AlbumCard key={a.link} album={a} destaque />
          ))}
        </div>
      </section>

      <section className="pt-20">
        <h2 className="text-3xl font-extrabold md:text-4xl">Edições anteriores</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {anteriores.map((a) => (
            <AlbumCard key={a.link} album={a} />
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/55">
          Os álbuns abrem no SharePoint ou no Google Fotos, em uma nova aba.
        </p>
      </section>
    </main>
  );
}
