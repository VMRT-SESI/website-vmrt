import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, Lock, Trophy, ArrowLeft, ArrowRight } from "lucide-react";
import { edicoes, getEdicao, rotuloDisputa } from "@/lib/torneios";
import { contato } from "@/lib/site";
import { unstable_ViewTransition as ViewTransition } from "react";
import { Eyebrow, Pill, SectionHeader, Arches, CountUp } from "@/components/ui";

type Props = { params: Promise<{ ano: string }> };

export function generateStaticParams() {
  return edicoes.map((e) => ({ ano: String(e.ano) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ano } = await params;
  const e = getEdicao(Number(ano));
  if (!e) return {};
  return {
    title: `Torneio VMRT ${e.ano}`,
    description: `${e.titulo}: equipes, campeões, datas e local do Torneio VMRT ${e.ano}, temporada ${e.temporada} da FIRST LEGO League.`,
    openGraph: { images: [{ url: e.disputas[0].capa }] },
  };
}

export default async function TorneioPage({ params }: Props) {
  const { ano } = await params;
  const e = getEdicao(Number(ano));
  if (!e) notFound();

  const idx = edicoes.findIndex((x) => x.ano === e.ano);
  const maisRecente = edicoes[idx - 1];
  const anterior = edicoes[idx + 1];
  const capa = e.disputas.find((d) => d.tipo === "Externo")?.capa ?? e.disputas[0].capa;
  const datas = [...e.disputas].sort((a, b) => parseInt(a.data) - parseInt(b.data));

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative isolate flex flex-col justify-between gap-12 overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white md:p-12">
            <div aria-hidden="true" className="pattern-hex hex-drift fade-up absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-50" />
            <div className="rise space-y-6">
              <div className="flex flex-wrap gap-2">
                <Eyebrow tone="dark">Torneio VMRT {e.ano}</Eyebrow>
                <span className="inline-flex rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-ink">
                  FLL {e.temporadaFLL}
                </span>
              </div>
              <ViewTransition name={`edicao-${e.ano}`} share="shared" default="none">
                <h1 className="w-fit text-5xl font-extrabold leading-[0.95] md:text-7xl">{e.titulo}</h1>
              </ViewTransition>
              <p className="max-w-lg text-lg leading-relaxed text-white/75">{e.resumo}</p>
            </div>
            <dl className="rise grid grid-cols-3 gap-4 border-t border-white/15 pt-6 [animation-delay:150ms]">
              {e.numeros.map((n) => (
                <div key={n.label}>
                  <dd className="display text-4xl font-extrabold text-brand md:text-5xl"><CountUp value={n.valor} /></dd>
                  <dt className="mt-1 text-sm text-white/60">{n.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <ViewTransition name={`capa-${e.ano}`} share="shared" default="none">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] lg:aspect-auto lg:min-h-[34rem]">
            <Image
              src={capa}
              alt={`Participantes do Torneio VMRT ${e.ano} reunidos`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="hero-img-parallax object-cover"
            />
          </div>
          </ViewTransition>
        </div>
      </section>

      {/* TEMPORADA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal space-y-6">
            <Eyebrow>A temporada</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.02] md:text-[3.4rem]">
              {e.temporada}
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-ink/70">{e.sobre}</p>
          </div>
          <div className="reveal-scale overflow-hidden rounded-[2rem] bg-ink">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={e.video}
                title={`Vídeo oficial da temporada ${e.temporada} da FIRST LEGO League`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal">
        <SectionHeader
          align="split"
          eyebrow="Resultados"
          title="Quem levou o troféu."
          intro="As equipes são avaliadas nas mesmas categorias da FIRST LEGO League. O Champion’s Award vai para quem se destaca no conjunto."
        />
        </div>
        <div className={`mt-14 grid gap-4 ${e.disputas.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {e.disputas.map((d) => (
            <article key={d.tipo} className="reveal-tilt rounded-[2rem] bg-paper p-6 md:p-8">
              <header className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-3xl font-extrabold">{rotuloDisputa(d.tipo)}</h3>
                  <p className="mt-1 text-sm text-ink/60">{d.data} • {d.equipes.length} equipes</p>
                </div>
                <span className={`flex h-12 w-12 items-center justify-center rounded-full ${d.tipo === "Externo" ? "bg-brand" : "bg-ink text-white"}`}>
                  <Trophy size={20} />
                </span>
              </header>

              <ol className="mt-6 border-t-[1.5px] border-ink">
                {d.vencedores.map((v, i) => {
                  const vmrt = v.equipe === "VMRT";
                  return (
                    <li
                      key={v.categoria}
                      className={`row-light flex items-center justify-between gap-4 border-b-[1.5px] border-ink/10 py-4 ${i === 0 ? "py-5" : ""}`}
                    >
                      <span className={`text-sm font-medium ${i === 0 ? "text-ink" : "text-ink/60"}`}>{v.categoria}</span>
                      <span
                        className={`display text-right font-bold ${i === 0 ? "text-2xl" : "text-lg"} ${vmrt ? "mark" : ""}`}
                      >
                        {v.equipe}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">Equipes participantes</p>
                <ul className="stagger mt-3 flex flex-wrap gap-2">
                  {d.equipes.map((t) => (
                    <li
                      key={t}
                      className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
                        t === "VMRT" ? "bg-brand text-ink" : "border-[1.5px] border-ink/15"
                      }`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* DATAS E LOCAL */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="stagger grid gap-4 md:grid-cols-[1fr_1fr_0.8fr]">
          <div className="rounded-[2rem] bg-sand p-8">
            <CalendarDays size={28} strokeWidth={1.5} />
            <h2 className="mt-6 text-2xl font-extrabold">Datas</h2>
            <ul className="mt-4 space-y-3">
              {datas.map((d) => (
                <li key={d.tipo} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                  <span className="display text-xl font-bold">{d.data}</span>
                  <span className="text-sm text-ink/65">{rotuloDisputa(d.tipo)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-sand p-8">
            <MapPin size={28} strokeWidth={1.5} />
            <h2 className="mt-6 text-2xl font-extrabold">{contato.escola}</h2>
            <address className="mt-3 not-italic leading-relaxed text-ink/70">
              {contato.rua}
              <br />
              {contato.bairro}
            </address>
            <a href={contato.mapa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-sm font-semibold text-brand-ink underline underline-offset-4">
              Ver no mapa
            </a>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white">
            <Lock size={28} strokeWidth={1.5} className="text-brand" />
            <h2 className="mt-6 text-2xl font-extrabold">{e.aberto ? "Aberto ao público" : "Evento fechado"}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {e.aberto
                ? "Venha torcer pelas equipes."
                : "Esta edição não foi aberta ao público geral. Quer participar da próxima? Fale com a gente."}
            </p>
            <Link href="/contato" className="mt-4 inline-flex text-sm font-semibold text-brand underline underline-offset-4">
              Entrar em contato
            </Link>
            <Arches className="absolute -bottom-8 -right-8 w-32 text-white/10" />
          </div>
        </div>

        {/* NAVEGAÇÃO ENTRE EDIÇÕES */}
        <nav aria-label="Outras edições" className="reveal mt-16 flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-ink pt-8">
          {anterior ? (
            <Link href={`/torneio/${anterior.ano}`} className="group inline-flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-ink transition group-hover:bg-ink group-hover:text-white">
                <ArrowLeft size={18} />
              </span>
              <span>
                <span className="block text-xs text-ink/55">Edição anterior</span>
                <span className="display text-xl font-bold">{anterior.ano} • {anterior.temporada}</span>
              </span>
            </Link>
          ) : <span />}
          {maisRecente ? (
            <Link href={`/torneio/${maisRecente.ano}`} className="group inline-flex items-center gap-4 text-right">
              <span>
                <span className="block text-xs text-ink/55">Próxima edição</span>
                <span className="display text-xl font-bold">{maisRecente.ano} • {maisRecente.temporada}</span>
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand transition group-hover:bg-ink group-hover:text-white">
                <ArrowRight size={18} />
              </span>
            </Link>
          ) : (
            <Pill href="/galeria" variant="ink">Ver fotos do torneio</Pill>
          )}
        </nav>
      </section>
    </main>
  );
}
