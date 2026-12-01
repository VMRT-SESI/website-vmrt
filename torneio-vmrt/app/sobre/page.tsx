import type { Metadata } from "next";
import Image from "next/image";
import { Wrench, Lightbulb, Users, HeartHandshake } from "lucide-react";
import { FOUNDED, contato } from "@/lib/site";
import type { CSSProperties } from "react";
import { Eyebrow, Pill, SectionHeader, Arches, CountUp } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a VMRT, equipe de robótica do SESI Vila das Mercês (São Paulo) fundada em 2016, que compete na FIRST LEGO League e na OBR.",
};

const jeito = [
  {
    icon: Wrench,
    titulo: "Mão na massa",
    texto: "Montamos, testamos e reprogramamos o robô quantas vezes for preciso até a missão sair igual em toda rodada.",
  },
  {
    icon: Lightbulb,
    titulo: "Inovação com propósito",
    texto: "Toda temporada parte de um problema real. A equipe pesquisa, propõe uma solução e a defende na frente dos juízes.",
  },
  {
    icon: Users,
    titulo: "Todo mundo ensina",
    texto: "Do 6º ano ao Ensino Médio, os veteranos passam o que sabem e os novatos chegam com ideias que ninguém tinha pensado.",
  },
  {
    icon: HeartHandshake,
    titulo: "Gracious Professionalism",
    texto: "Competimos com vontade e respeito. Se a equipe ao lado precisa de uma peça ou de ajuda, a gente ajuda.",
  },
];

const competicoes = [
  {
    sigla: "FLL",
    nome: "FIRST LEGO League Challenge",
    texto:
      "Competição internacional em que cada equipe constrói e programa um robô LEGO para cumprir missões na mesa, desenvolve um projeto de inovação sobre o tema da temporada e é avaliada pelos Core Values.",
    areas: ["Desafio de Mesa", "Design do Robô", "Projeto de Inovação", "Core Values"],
    estilo: "bg-ink text-white",
    chip: "border-white/30 text-white/80",
  },
  {
    sigla: "OBR",
    nome: "Olimpíada Brasileira de Robótica",
    texto:
      "Olimpíada científica nacional em que robôs totalmente autônomos seguem trajetos, superam obstáculos e cumprem missões de resgate, sem nenhuma ajuda humana durante a prova.",
    areas: ["Robô autônomo", "Sensores", "Programação", "Resgate"],
    estilo: "bg-brand text-ink",
    chip: "border-ink/30 text-ink/80",
  },
];

export default function Sobre() {
  const anos = new Date().getFullYear() - FOUNDED;

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl pb-12 pt-10 md:pt-16">
          <div className="rise"><Eyebrow>Sobre a VMRT</Eyebrow></div>
          <h1 className="rise mt-6 text-5xl font-extrabold leading-[0.95] [animation-delay:60ms] sm:text-6xl xl:text-[5.5rem]">
            {anos} anos transformando curiosidade em <span className="mark">robôs.</span>
          </h1>
          <p className="rise mt-7 max-w-2xl text-lg leading-relaxed text-ink/70 [animation-delay:120ms] md:text-xl">
            A Vila das Mercês Robotic Team é a equipe de robótica do SESI 402, em
            São Paulo. Desde {FOUNDED}, estudantes do 6º ano do Ensino Fundamental
            ao 3º ano do Ensino Médio aprendem engenharia, programação e trabalho
            em equipe do jeito mais divertido: competindo.
          </p>
        </div>

        {/* Mosaico de fotos */}
        <div className="reveal-clip grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          <div style={{ "--speed": 10 } as CSSProperties} className="parallax relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem] md:row-span-2 md:aspect-auto">
            <Image src="/fotos/foto1.jpeg" alt="Integrantes da VMRT conversando em roda antes de uma rodada" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div style={{ "--speed": 45 } as CSSProperties} className="parallax relative aspect-square overflow-hidden rounded-[2rem]">
            <Image src="/carrossel/6.png" alt="Estudantes ajustando o robô na mesa de treino" fill sizes="25vw" className="object-cover" />
          </div>
          <div style={{ "--speed": -25 } as CSSProperties} className="parallax relative flex aspect-square flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-6 text-white">
            <p className="display text-6xl font-extrabold text-brand"><CountUp value={FOUNDED} from={2000} /></p>
            <p className="text-sm text-white/70">o ano em que tudo começou.</p>
          </div>
          <div style={{ "--speed": 60 } as CSSProperties} className="parallax relative flex aspect-square flex-col justify-between overflow-hidden rounded-[2rem] bg-brand p-6">
            <p className="display text-3xl font-extrabold leading-tight">6º ano ao Ensino Médio</p>
            <Arches className="absolute -bottom-6 -right-6 w-28 text-paper" />
          </div>
          <div style={{ "--speed": -35 } as CSSProperties} className="parallax relative aspect-square overflow-hidden rounded-[2rem]">
            <Image src="/fotos/foto3.jpeg" alt="Estudante da VMRT sorrindo durante a competição" fill sizes="25vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* JEITO VMRT: cards que se empilham durante a rolagem */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>O jeito VMRT</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.02] md:text-[3.4rem]">Como a equipe funciona.</h2>
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              Prêmios são consequência. O objetivo é formar gente com visão,
              criatividade e coragem para errar, aprender e tentar de novo.
            </p>
          </div>
          <ul className="space-y-4 pb-10">
            {jeito.map(({ icon: Icon, titulo, texto }, i) => {
              const estilos = ["bg-paper", "bg-ink text-white", "bg-brand", "bg-sand"];
              const escuro = i === 1;
              return (
                <li
                  key={titulo}
                  className="sticky"
                  style={{ top: `calc(6.5rem + ${i * 1.5}rem)` }}
                >
                  <div className={`stack-card flex min-h-[15rem] flex-col justify-between gap-8 rounded-[2rem] p-8 shadow-[0_-12px_32px_-20px_rgba(20,20,20,0.35)] md:p-10 ${estilos[i]}`}>
                    <div className="flex items-start justify-between gap-6">
                      <h3 className="text-3xl font-extrabold md:text-4xl">{titulo}</h3>
                      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${escuro ? "bg-brand text-ink" : "border-[1.5px] border-current"}`}>
                        <Icon size={24} strokeWidth={1.75} />
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-6">
                      <p className={`max-w-md text-lg leading-relaxed ${escuro ? "text-white/75" : "text-ink/75"}`}>{texto}</p>
                      <span className="display tabular text-5xl font-extrabold opacity-20">0{i + 1}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* COMPETIÇÕES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal"><SectionHeader eyebrow="Onde competimos" title="Duas competições, dois jeitos de pensar robótica." /></div>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {competicoes.map((c) => (
            <article key={c.sigla} className={`${c.sigla === "FLL" ? "reveal-left" : "reveal-right"} relative isolate flex flex-col overflow-hidden rounded-[2.5rem] p-8 md:p-12 ${c.estilo}`}>
              {c.sigla === "FLL" && (
                <span aria-hidden="true" className="pattern-hex fade-up absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-40" />
              )}
              <p className="display text-8xl font-extrabold leading-none tracking-tighter md:text-9xl">{c.sigla}</p>
              <h3 className="mt-6 text-2xl font-bold">{c.nome}</h3>
              <p className="mt-3 flex-1 text-lg leading-relaxed opacity-80">{c.texto}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {c.areas.map((a) => (
                  <li key={a} className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-sm font-medium ${c.chip}`}>{a}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ONDE ESTAMOS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal-clip relative aspect-[2/1] overflow-hidden rounded-[2rem]">
            <Image src="/fotos/foto6.jpeg" alt="Equipe vencedora do Champion’s Award no Torneio VMRT" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="reveal space-y-6">
            <Eyebrow>Onde estamos</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.02] md:text-5xl">{contato.escola}</h2>
            <address className="text-lg not-italic leading-relaxed text-ink/70">
              {contato.rua}
              <br />
              {contato.bairro}
            </address>
            <div className="flex flex-wrap gap-3">
              <Pill href="/contato">Fale com a equipe</Pill>
              <Pill href={contato.mapa} variant="outline" external>Ver no mapa</Pill>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
