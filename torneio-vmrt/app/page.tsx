import Image from "next/image";
import Link from "next/link";
import { Trophy, Lightbulb, Handshake, HeartHandshake, Network, Cog } from "lucide-react";
import { FOUNDED, totalPremios, tournamentYears } from "@/lib/site";
import Conquistas from "@/components/Conquistas";
import { edicoes } from "@/lib/torneios";
import { unstable_ViewTransition as ViewTransition } from "react";
import { ArrowCircle, Arches, Burst, CountUp, Eyebrow, Marquee, Pill, ScrollWords, SectionHeader } from "@/components/ui";

const valores = [
  { icon: Lightbulb, label: "Inovação e criatividade" },
  { icon: Handshake, label: "Coopertition" },
  { icon: HeartHandshake, label: "Gracious Professionalism" },
  { icon: Network, label: "Pensamento sistêmico" },
  { icon: Cog, label: "STEM e engenharia" },
];

const bastidores = [
  { src: "/carrossel/7.png", alt: "Equipe comemorando no palco do torneio" },
  { src: "/carrossel/9.png", alt: "Estudantes conversando durante o torneio" },
  { src: "/carrossel/11.png", alt: "Juiz avaliando o robô de uma equipe" },
];

export default function Home() {
  const anos = new Date().getFullYear() - FOUNDED;
  const [e1, e2, e3, e4] = edicoes;

  return (
    <main>
      {/* ================= HERO ================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hero-shrink relative isolate flex min-h-[min(88dvh,780px)] flex-col justify-end overflow-hidden rounded-[2.5rem] bg-ink text-white">
          <Image
            src="/carrossel/10.png"
            alt="Dezenas de estudantes e mentores reunidos no auditório durante o Torneio VMRT"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="hero-img-parallax -z-20 object-cover object-[50%_35%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/40" />
          <div aria-hidden="true" className="pattern-hex hex-drift fade-up absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-60" />

          <div className="rise absolute right-4 top-4 flex items-center gap-3 rounded-full bg-paper py-2 pl-2 pr-5 text-ink shadow-xl [animation-delay:400ms] sm:right-6 sm:top-6">
            <span className="float flex h-10 w-10 items-center justify-center rounded-full bg-brand">
              <Trophy size={18} />
            </span>
            <span className="text-sm leading-tight">
              <strong className="block font-semibold">1º lugar em 2 categorias</strong>
              <span className="text-ink/60">FLL Regional 2025</span>
            </span>
          </div>

          <div className="relative px-6 pb-10 pt-28 sm:px-10 md:px-14 md:pb-12">
            <div className="rise max-w-2xl space-y-6">
              <Eyebrow tone="dark">SESI Vila das Mercês • desde {FOUNDED}</Eyebrow>
              <h1 className="text-[2.6rem] font-extrabold leading-[0.95] sm:text-6xl md:text-7xl">
                Vila das Mercês <span className="mark text-ink">Robotic Team.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-white/80">
                Somos a VMRT, equipe de robótica do SESI 402. Estudantes do 6º ano
                ao Ensino Médio que constroem, programam e competem na FIRST LEGO
                League e na OBR.
              </p>
              <div className="flex flex-wrap gap-3">
                <Pill href="/sobre">Conheça a equipe</Pill>
                <Pill href={`/torneio/${tournamentYears[0]}`} variant="outline-light">
                  Torneio {tournamentYears[0]}
                </Pill>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa de cápsulas */}
        <ul className="stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_auto_1fr] md:gap-4">
          <li className="relative isolate flex h-24 items-center justify-center overflow-hidden rounded-full md:h-28">
            <Image src="/carrossel/6.png" alt="" fill sizes="25vw" className="-z-10 object-cover" />
            <span className="absolute inset-0 -z-10 bg-ink/45" />
            <span className="display text-2xl font-bold text-white md:text-3xl">Montar</span>
          </li>
          <li className="flex h-24 items-center justify-center rounded-full bg-ink md:h-28">
            <span className="display text-2xl font-bold text-white md:text-3xl">Programar</span>
          </li>
          <li className="hidden h-28 w-44 items-center justify-center rounded-full bg-brand md:flex">
            <svg viewBox="0 0 80 32" className="nudge w-20" aria-hidden="true">
              <path d="M2 16h72M60 3l14 13-14 13" fill="none" stroke="#141414" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
          <li className="relative isolate col-span-2 flex h-24 items-center justify-center overflow-hidden rounded-full md:col-span-1 md:h-28">
            <Image src="/carrossel/8.png" alt="" fill sizes="25vw" className="-z-10 object-cover" />
            <span className="absolute inset-0 -z-10 bg-ink/45" />
            <span className="display text-2xl font-bold text-white md:text-3xl">Competir</span>
          </li>
        </ul>
      </section>

      {/* ================= MANIFESTO ================= */}
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 md:pt-36 lg:px-8">
        <ScrollWords
          className="display text-[2rem] font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-[3.6rem]"
          text="Robótica, pra gente, é sobre pessoas: errar e tentar de novo, ensinar quem acabou de chegar, competir com respeito e construir juntos o que ninguém faria sozinho."
          destaques={["pessoas", "juntos"]}
        />
      </section>

      {/* ================= QUEM SOMOS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="reveal space-y-7">
            <Eyebrow>Quem somos</Eyebrow>
            <h2 className="text-4xl font-extrabold leading-[1.02] md:text-[3.4rem]">
              {anos} anos aprendendo a errar rápido e melhorar sempre.
            </h2>
            <div className="max-w-xl space-y-4 text-lg leading-relaxed text-ink/70">
              <p>
                A VMRT nasceu em {FOUNDED} no SESI da Vila das Mercês, em São Paulo.
                Desde então, toda temporada começa do mesmo jeito: uma mesa de
                missões, um problema do mundo real e uma equipe disposta a testar
                até dar certo.
              </p>
              <p>
                Na <strong className="text-ink">FIRST LEGO League</strong> e na{" "}
                <strong className="text-ink">Olimpíada Brasileira de Robótica</strong>,
                aprendemos engenharia, programação e, principalmente, a trabalhar
                juntos.
              </p>
            </div>
            <Pill href="/sobre" variant="outline">
              Nossa história
            </Pill>
          </div>

          <div className="stagger grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image src="/equipe.jpeg" alt="Integrantes da VMRT posando com a bandeira da equipe" fill sizes="(max-width: 1024px) 100vw, 45vw" className="img-drift object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white">
              <p className="display text-5xl font-extrabold md:text-6xl"><CountUp value={FOUNDED} from={2000} /></p>
              <p className="mt-2 text-sm text-white/65">ano de fundação</p>
              <span aria-hidden="true" className="pattern-dots absolute -bottom-2 -right-2 h-20 w-24 text-white/25" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] bg-brand p-6">
              <p className="display text-5xl font-extrabold md:text-6xl"><CountUp value={totalPremios} /></p>
              <p className="mt-2 text-sm text-ink/75">prêmios em competições</p>
              <Arches className="absolute -bottom-6 -right-4 w-24 text-ink/15" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONQUISTAS ================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal">
        <SectionHeader
          align="split"
          eyebrow="Conquistas"
          title="Prêmios e etapas que contam a nossa trajetória."
          intro="Cada troféu representa horas de treino na mesa, código reescrito, apresentações ensaiadas e muito trabalho em equipe."
        />
        </div>

        <Conquistas />
      </section>

      {/* ================= TORNEIO (rolagem horizontal fixa) ================= */}
      <section className="hscroll relative" aria-label="Edições do Torneio VMRT">
        <div className="hscroll-sticky flex flex-col justify-center gap-8 py-20 md:gap-12">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div>
            <SectionHeader
              align="split"
              eyebrow="Torneio VMRT"
              title={<>Um dia inteiro de robótica, <span className="mark">feito por nós.</span></>}
              intro="Todo ano organizamos o Torneio VMRT, com edições interna e externa, para que mais equipes treinem no formato da FLL, troquem experiências e façam amigos."
            />
            </div>

          </div>

          <div className="hscroll-track hscroll-pad flex gap-4 pb-2">
          <Link href={`/torneio/${e1.ano}`} className="hscroll-card h-[22rem] w-[min(80vw,24rem)] shrink-0 md:h-[26rem] group flex flex-col overflow-hidden rounded-[1.75rem] bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <ViewTransition name={`capa-${e1.ano}`} share="shared" default="none">
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-[4/3]">
                <Image src="/carrossel/3.png" alt="Equipes reunidas ao redor das mesas no Torneio VMRT" fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-bold">Edição atual</span>
              </div>
              </ViewTransition>
              <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div>
                  <p className="text-sm font-semibold text-brand-ink">{e1.ano} • {e1.temporada}</p>
                  <ViewTransition name={`edicao-${e1.ano}`} share="shared" default="none">
                  <h3 className="w-fit mt-1 text-2xl font-bold leading-tight">{e1.titulo}</h3>
                </ViewTransition>
                </div>
                <ArrowCircle tone="outline" />
              </div>
            </Link>

            <Link href={`/torneio/${e2.ano}`} className="hscroll-card h-[22rem] w-[min(80vw,24rem)] shrink-0 md:h-[26rem] group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Edição {e2.ano}</p>
                <ViewTransition name={`edicao-${e2.ano}`} share="shared" default="none">
                  <h3 className="w-fit mt-3 text-[1.75rem] font-bold leading-tight">{e2.titulo}</h3>
                </ViewTransition>
                <p className="mt-2 text-sm text-white/60">Temporada {e2.temporada}</p>
              </div>
              <span aria-hidden="true" className="pattern-dots absolute -bottom-10 -right-10 h-52 w-52 rounded-full text-white/70 [mask-image:radial-gradient(circle,black_45%,transparent_70%)]" />
              <ArrowCircle tone="outline-light" />
            </Link>

            <Link href={`/torneio/${e3.ano}`} className="hscroll-card h-[22rem] w-[min(80vw,24rem)] shrink-0 md:h-[26rem] group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-sand p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <div>
                <span className="inline-flex rounded-full border-[1.5px] border-ink px-3 py-1 text-xs font-bold uppercase tracking-wider">Edição {e3.ano}</span>
                <ViewTransition name={`edicao-${e3.ano}`} share="shared" default="none">
                  <h3 className="w-fit mt-4 text-[1.75rem] font-bold leading-tight">{e3.titulo}</h3>
                </ViewTransition>
                <p className="mt-2 text-sm text-ink/60">Temporada {e3.temporada}</p>
              </div>
              <span aria-hidden="true" className="pattern-hex fade-up absolute inset-x-0 bottom-0 h-1/2" />
              <span className="relative"><ArrowCircle tone="ink" /></span>
            </Link>

            <Link href={`/torneio/${e4.ano}`} className="hscroll-card h-[22rem] w-[min(80vw,24rem)] shrink-0 md:h-[26rem] group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-brand p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">Edição {e4.ano}</p>
                <ViewTransition name={`edicao-${e4.ano}`} share="shared" default="none">
                  <h3 className="w-fit mt-3 text-[1.75rem] font-bold leading-tight">{e4.titulo}</h3>
                </ViewTransition>
                <p className="mt-2 text-sm text-ink/70">Temporada {e4.temporada}</p>
              </div>
              <Arches className="absolute -bottom-3 -right-6 w-44 text-paper" />
              <span className="relative"><ArrowCircle tone="paper" /></span>
            </Link>
            <Link
              href="/galeria"
              className="hscroll-card group relative flex h-[22rem] w-[min(80vw,24rem)] shrink-0 flex-col justify-between overflow-hidden rounded-[1.75rem] border-[1.5px] border-dashed border-ink/30 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:h-[26rem]"
            >
              <p className="display text-[1.75rem] font-bold leading-tight">Quer ver como foi? Os álbuns estão na galeria.</p>
              <ArrowCircle tone="brand" size="lg" />
            </Link>
          </div>

          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-1 overflow-hidden rounded-full bg-base-300" aria-hidden="true">
              <div className="hscroll-progress h-full w-full bg-brand" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 md:pb-32 lg:px-8">
        <div className="reveal mt-6 rounded-[1.75rem] border-[1.5px] border-ink/15 p-6 md:p-8">
          <p className="text-sm font-semibold text-ink/60">O que o torneio promove</p>
          <ul className="stagger mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {valores.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-start gap-3">
                <Icon size={30} strokeWidth={1.5} />
                <span className="text-sm font-semibold leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= LETREIRO ================= */}
      <div className="reveal-scale mb-24 bg-ink py-6 text-white md:mb-32 md:py-8">
        <Marquee items={["Montar", "Programar", "Competir", "Coopertition", "Gracious Professionalism", "Muito mais que robôs"]} />
      </div>

      {/* ================= BASTIDORES ================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal"><SectionHeader eyebrow="Galeria" title="Por trás de cada rodada." /></div>
        <div className="stagger mt-12 grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-4">
          <Link href="/galeria" className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <Image src="/carrossel/2.png" alt="Equipe apresentando o projeto para os juízes" fill sizes="(max-width: 768px) 100vw, 40vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="m-3 rounded-[2rem] bg-brand p-6">
              <p className="display text-2xl font-bold leading-tight">Reviva as edições do torneio</p>
              <p className="mt-2 text-sm text-ink/75">Álbuns completos de 2023 a 2026, com as disputas internas e externas.</p>
              <span className="mt-4 inline-flex items-center gap-3 text-sm font-semibold">
                Abrir a galeria <ArrowCircle tone="ink" size="sm" />
              </span>
            </div>
          </Link>
          {bastidores.map((b) => (
            <div key={b.src} className="relative hidden min-h-[26rem] overflow-hidden rounded-full md:block">
              <Image src={b.src} alt={b.alt} fill sizes="20vw" className="img-drift object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 md:mt-32 lg:px-8">
        <div className="reveal-clip relative isolate overflow-hidden rounded-[2.5rem] bg-brand px-8 py-14 md:px-14 md:py-20">
          <Arches className="absolute -bottom-10 right-4 -z-10 w-72 text-paper md:right-16 md:w-96" />
          <Burst className="absolute right-[45%] top-8 -z-10 hidden w-20 text-ink/20 md:block" />
          <div className="max-w-2xl space-y-6">
            <h2 className="text-4xl font-extrabold leading-[1] md:text-6xl">Bora construir algo juntos?</h2>
            <p className="max-w-lg text-lg text-ink/80">
              Quer apoiar a equipe, trazer sua escola para o Torneio VMRT ou só
              conhecer o nosso trabalho? A gente responde.
            </p>
            <Pill href="/contato" variant="ink">Falar com a VMRT</Pill>
          </div>
        </div>
      </section>
    </main>
  );
}
