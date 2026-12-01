import { Trophy, Medal, ArrowRight, Flag, Star } from "lucide-react";
import { temporadas, totalPremios, type Temporada, type EtapaPercurso } from "@/lib/site";
import { CountUp } from "@/components/ui";

/*
  Seção de conquistas.
  - Filtros (Todas / FLL / OBR / Destaques) feitos só com CSS: inputs radio + :has().
  - Temporadas com destaque: true viram cards escuros em evidência, em qualquer ano.
  - O percurso mostra as etapas disputadas e quando a equipe avançou para a próxima.
*/

const filtros = [
  { id: "todas", label: "Todas" },
  { id: "fll", label: "FLL" },
  { id: "obr", label: "OBR" },
  { id: "destaques", label: "Destaques" },
];

const medalha = { 1: "1º lugar", 2: "2º lugar", 3: "3º lugar" } as const;

function Percurso({ etapas, dark }: { etapas: EtapaPercurso[]; dark: boolean }) {
  return (
    <ol className="flex flex-wrap items-center gap-2" aria-label="Percurso nas etapas">
      {etapas.map((e, i) => {
        const avancou = e.status === "classificada";
        const campea = e.status === "campea";
        return (
          <li key={e.etapa} className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                campea || avancou
                  ? "bg-brand text-ink"
                  : dark
                    ? "border-[1.5px] border-white/30 text-white"
                    : "border-[1.5px] border-ink/25"
              }`}
            >
              {campea ? <Trophy size={14} /> : <Flag size={14} />}
              {e.etapa}
              {e.detalhe && <span className={`font-normal ${campea || avancou ? "text-ink/70" : "opacity-70"}`}>• {e.detalhe}</span>}
            </span>
            {avancou && i < etapas.length - 1 && (
              <span className={`inline-flex items-center gap-1 text-xs font-semibold ${dark ? "text-brand" : "text-brand-ink"}`}>
                avançou <ArrowRight size={14} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function CardDestaque({ t }: { t: Temporada }) {
  const avancos = t.percurso?.filter((p) => p.status === "classificada").length ?? 0;
  const podios = t.premios.filter((p) => p.colocacao).length;
  return (
    <article className="relative isolate overflow-hidden rounded-[2rem] bg-ink p-6 text-white md:p-10">
      <span aria-hidden="true" className="pattern-hex hex-drift fade-up absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-40" />
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
        <div className="flex items-start gap-4 lg:flex-col lg:gap-3">
          <p className="display tabular text-6xl font-extrabold leading-none text-brand md:text-8xl">{t.ano}</p>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">{t.competicao}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/30 px-3 py-1 text-xs font-semibold">
              <Star size={12} /> Destaque
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {t.resumo && <p className="display max-w-2xl text-2xl font-bold leading-snug md:text-3xl">{t.resumo}</p>}

          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dd className="display text-4xl font-extrabold"><CountUp value={t.premios.length} /></dd>
              <dt className="text-sm text-white/60">{t.premios.length === 1 ? "prêmio" : "prêmios"}</dt>
            </div>
            {podios > 0 && (
              <div>
                <dd className="display text-4xl font-extrabold"><CountUp value={podios} /></dd>
                <dt className="text-sm text-white/60">{podios === 1 ? "pódio" : "pódios"}</dt>
              </div>
            )}
            {avancos > 0 && (
              <div>
                <dd className="display text-4xl font-extrabold"><CountUp value={avancos} /></dd>
                <dt className="text-sm text-white/60">{avancos === 1 ? "etapa avançada" : "etapas avançadas"}</dt>
              </div>
            )}
          </dl>

          {t.percurso && t.percurso.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Percurso</p>
              <Percurso etapas={t.percurso} dark />
            </div>
          )}

          <ul className="stagger grid gap-2 border-t border-white/15 pt-6 sm:grid-cols-2">
            {t.premios.map((p) => (
              <li key={p.titulo} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${p.colocacao ? "bg-brand text-ink" : "border border-white/30"}`}>
                  {p.colocacao ? <Medal size={18} /> : <Trophy size={16} />}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-tight">
                    {p.colocacao ? `${medalha[p.colocacao]} – ${p.titulo}` : p.titulo}
                  </span>
                  {p.etapa && <span className="text-sm text-white/55">{p.etapa}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function LinhaTemporada({ t }: { t: Temporada }) {
  return (
    <article className="grid gap-4 border-b-[1.5px] border-ink/15 py-6 sm:grid-cols-[7rem_1fr] sm:gap-6">
      <div className="flex items-center gap-3 sm:block">
        <p className="focus-center display tabular text-3xl font-extrabold">{t.ano}</p>
        <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white sm:mt-2 sm:inline-block">{t.competicao}</span>
      </div>
      <div className="space-y-3">
        <ul className="flex flex-wrap gap-2">
          {t.premios.map((p) => (
            <li
              key={p.titulo}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-base font-semibold ${
                p.colocacao ? "bg-brand" : "bg-paper"
              }`}
            >
              {p.colocacao ? <Medal size={16} /> : <Trophy size={15} className="text-ink/60" />}
              {p.colocacao ? `${medalha[p.colocacao]} – ${p.titulo}` : p.titulo}
              {p.etapa && <span className="text-sm font-normal text-ink/55">• {p.etapa}</span>}
            </li>
          ))}
        </ul>
        {t.percurso && t.percurso.length > 0 && <Percurso etapas={t.percurso} dark={false} />}
      </div>
    </article>
  );
}

export default function Conquistas() {
  const temporadasCount = temporadas.length;
  const podios = temporadas.reduce((n, t) => n + t.premios.filter((p) => p.colocacao).length, 0);
  const avancos = temporadas.reduce((n, t) => n + (t.percurso?.filter((p) => p.status === "classificada").length ?? 0), 0);

  const resumo = [
    { valor: totalPremios, label: "prêmios" },
    { valor: podios, label: "pódios" },
    { valor: temporadasCount, label: "temporadas premiadas" },
    ...(avancos > 0 ? [{ valor: avancos, label: "etapas avançadas" }] : []),
  ];

  return (
    <div className="conquistas">
      {/* Números gerais */}
      <dl className={`stagger mt-12 grid grid-cols-2 gap-3 ${resumo.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {resumo.map((r, i) => (
          <div key={r.label} className={`rounded-[1.5rem] p-5 ${i === 0 ? "bg-brand" : "bg-paper"}`}>
            <dd className="display text-4xl font-extrabold md:text-5xl"><CountUp value={r.valor} /></dd>
            <dt className={`mt-1 text-sm ${i === 0 ? "text-ink/75" : "text-ink/60"}`}>{r.label}</dt>
          </div>
        ))}
      </dl>

      {/* Filtros (CSS :has) */}
      <fieldset className="mt-10 flex flex-wrap items-center gap-2">
        <legend className="sr-only">Filtrar conquistas</legend>
        {filtros.map((f, i) => (
          <span key={f.id}>
            <input
              type="radio"
              name="filtro-conquistas"
              id={`f-${f.id}`}
              defaultChecked={i === 0}
              className="peer sr-only"
            />
            <label
              htmlFor={`f-${f.id}`}
              className="inline-flex cursor-pointer items-center rounded-full border-[1.5px] border-ink/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-base-100"
            >
              {f.label}
            </label>
          </span>
        ))}
      </fieldset>

      {/* Linha do tempo: a linha laranja se desenha conforme a rolagem */}
      <div className="relative mt-8 space-y-4 sm:pl-12">
        <div aria-hidden="true" className="absolute bottom-0 left-[0.6rem] top-0 hidden w-[3px] overflow-hidden rounded-full bg-base-300 sm:block">
          <div className="draw-line h-full w-full bg-brand" />
        </div>
        {temporadas.map((t) => (
          <div
            key={`${t.ano}-${t.competicao}`}
            data-comp={t.competicao}
            data-destaque={t.destaque ? "sim" : "nao"}
            className="conquista-item relative"
          >
            <span
              aria-hidden="true"
              className={`dot-pop absolute -left-12 hidden h-[1.45rem] w-[1.45rem] rounded-full border-4 border-base-100 bg-brand sm:block ${t.destaque ? "top-10" : "top-8"}`}
            />
            <div className={t.destaque ? "reveal-scale" : "reveal-right"}>
              {t.destaque ? <CardDestaque t={t} /> : <LinhaTemporada t={t} />}
            </div>
          </div>
        ))}
        <p className="conquistas-vazio hidden rounded-[1.5rem] border-[1.5px] border-dashed border-ink/25 p-8 text-center text-ink/60">
          Nenhuma conquista nesta categoria ainda. A próxima temporada está chegando.
        </p>
      </div>
    </div>
  );
}
