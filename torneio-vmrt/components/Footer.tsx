import Link from "next/link";
import { contato, redes, tournamentYears } from "@/lib/site";
import { Logo } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="relative isolate mt-28 overflow-hidden bg-ink text-white">
      {/* Faixa laranja, como a gola da camisa */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-brand" />
      <div aria-hidden="true" className="pattern-hex hex-drift fade-up absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-35" />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        <p className="text-fill display max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
          Muito mais <br className="hidden sm:block" />
          que <span className="text-brand">robôs.</span>
        </p>

        <div className="mt-16 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo variant="claro" size={42} />
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Vila das Mercês Robotic Team. A equipe de robótica do SESI 402, em
              São Paulo, desde 2016.
            </p>
          </div>

          <nav aria-label="Site">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Site</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/sobre", "Sobre a equipe"],
                ["/galeria", "Galeria"],
                ["/contato", "Contato"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-white/80 transition hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Torneio VMRT">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Torneio VMRT</h2>
            <ul className="space-y-2.5 text-sm">
              {tournamentYears.map((y) => (
                <li key={y}>
                  <Link href={`/torneio/${y}`} className="text-white/80 transition hover:text-brand">
                    Edição {y}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Fale com a gente</h2>
            <a href={`mailto:${contato.email}`} className="text-sm text-white/80 transition hover:text-brand">
              {contato.email}
            </a>
            <ul className="mt-5 flex gap-2">
              {redes.map((r) => (
                <li key={r.nome}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${r.nome} da VMRT`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-white/30 text-white/80 transition hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <i className={`${r.icon} flex text-base`} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VMRT • {contato.escola}</p>
          <p>FIRST® e LEGO® são marcas registradas de seus respectivos titulares.</p>
        </div>
      </div>
    </footer>
  );
}
