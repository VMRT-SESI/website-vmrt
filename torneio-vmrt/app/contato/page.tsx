import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { contato, redes } from "@/lib/site";
import { Eyebrow, ArrowCircle, Arches } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a equipe VMRT por e-mail ou pelas redes sociais oficiais.",
};

const motivos = [
  "Apoiar ou patrocinar a equipe",
  "Trazer sua equipe para o Torneio VMRT",
  "Convidar a VMRT para um evento",
  "Tirar dúvidas sobre robótica no SESI",
];

export default function Contato() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-between gap-10 rounded-[2.5rem] bg-paper p-8 md:p-12">
          <div className="rise space-y-6">
            <Eyebrow>Contato</Eyebrow>
            <h1 className="text-5xl font-extrabold leading-[0.95] md:text-7xl">
              Vamos <span className="mark">conversar?</span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-ink/70">
              A VMRT está sempre aberta a novas parcerias, equipes e ideias. Mande
              uma mensagem que a equipe responde.
            </p>
          </div>
          <ul className="stagger grid gap-2 sm:grid-cols-2">
            {motivos.map((m) => (
              <li key={m} className="flex items-start gap-3 rounded-2xl bg-base-100 p-4 text-sm font-medium">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {m}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[22rem] overflow-hidden rounded-[2.5rem]">
          <Image src="/equipe.jpeg" alt="Integrantes da VMRT reunidos com a bandeira da equipe" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
        </div>
      </section>

      <section className="stagger mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        {/* E-mail */}
        <a
          href={`mailto:${contato.email}`}
          className="group relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-[2.5rem] bg-brand p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink md:p-10"
        >
          <Arches className="absolute -bottom-10 -right-6 -z-10 w-56 text-paper" />
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white">
            <Mail size={20} />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink/70">Mande um e-mail</p>
            <p className="display mt-1 break-all text-3xl font-extrabold md:text-4xl">{contato.email}</p>
            <span className="mt-5 inline-flex items-center gap-3 text-sm font-semibold">
              Escrever agora <ArrowCircle tone="ink" size="sm" />
            </span>
          </div>
        </a>

        {/* Redes */}
        <div className="rounded-[2.5rem] bg-ink p-8 text-white md:p-10">
          <p className="text-sm font-semibold text-white/60">Acompanhe nas redes</p>
          <p className="mt-1 text-white/80">Bastidores, treinos, resultados e os robôs de cada temporada.</p>
          <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
            {redes.map((r) => (
              <li key={r.nome}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-white/30 transition group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                      <i className={`${r.icon} flex text-base`} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="display block text-xl font-bold">{r.nome}</span>
                      <span className="text-sm text-white/55">{r.usuario}</span>
                    </span>
                  </span>
                  <ArrowCircle tone="outline-light" size="sm" diagonal />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reveal mt-4 flex flex-col gap-6 rounded-[2.5rem] bg-sand p-8 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink">
            <MapPin size={20} />
          </span>
          <div>
            <p className="display text-2xl font-extrabold">{contato.escola}</p>
            <p className="text-ink/70">{contato.rua} • {contato.bairro}</p>
          </div>
        </div>
        <a
          href={contato.mapa}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 self-start rounded-full border-[1.5px] border-ink py-1.5 pl-5 pr-1.5 font-semibold transition hover:bg-ink hover:text-white md:self-auto"
        >
          Como chegar <ArrowCircle tone="ink" size="sm" diagonal />
        </a>
      </section>
    </main>
  );
}
