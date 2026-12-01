import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

export function Logo({
  variant = "escuro",
  size = 36,
  withText = true,
  className = "",
}: {
  variant?: "escuro" | "claro";
  size?: number;
  withText?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={variant === "escuro" ? "/logo-vmrt-escuro.png" : "/logo-vmrt-claro.png"}
        alt=""
        width={size}
        height={Math.round(size * 0.935)}
        priority
      />
      {withText && (
        <span className="display text-[1.6rem] font-extrabold leading-none tracking-tight">
          VMRT
        </span>
      )}
    </span>
  );
}

/** Rótulo pequeno de seção, em pílula com borda (como o "CASE STUDY" da referência) */
export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
        tone === "dark"
          ? "border-white/25 text-white/80"
          : "border-ink/20 text-ink/70"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

/** Círculo com seta que gira no hover do grupo */
export function ArrowCircle({
  tone = "ink",
  size = "md",
  diagonal = false,
}: {
  tone?: "ink" | "brand" | "paper" | "outline" | "outline-light";
  size?: "sm" | "md" | "lg";
  diagonal?: boolean;
}) {
  const tones = {
    ink: "bg-ink text-white",
    brand: "bg-brand text-ink",
    paper: "bg-paper text-ink",
    outline: "border-[1.5px] border-ink text-ink",
    "outline-light": "border-[1.5px] border-white text-white",
  };
  const sizes = { sm: "h-9 w-9", md: "h-11 w-11", lg: "h-14 w-14" };
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  return (
    <span aria-hidden="true" className={`arrow-btn shrink-0 ${tones[tone]} ${sizes[size]}`}>
      <Icon size={size === "lg" ? 22 : 18} strokeWidth={2} />
    </span>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  variant?: "brand" | "ink" | "outline" | "paper" | "outline-light";
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

/** Botão em pílula com seta, no estilo "Primary Button →" */
export function Pill({
  href,
  children,
  variant = "brand",
  external,
  className = "",
  ...rest
}: PillProps) {
  const styles = {
    brand: "bg-brand text-ink hover:bg-[#ff8f26]",
    ink: "bg-ink text-white hover:bg-black",
    outline: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white",
    paper: "bg-paper text-ink hover:bg-white",
    "outline-light": "border-[1.5px] border-white/80 text-white hover:bg-white hover:text-ink",
  };
  const cls = `group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-base-100 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {external ? (
        <ArrowUpRight size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      ) : (
        <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Arcos concêntricos (motivo "Arches") */
export function Arches({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      {[90, 72, 54, 36].map((r) => (
        <path
          key={r}
          d={`M${100 - r} 200 V${200 - r * 1.05} A${r} ${r} 0 0 1 ${100 + r} ${200 - r * 1.05} V200`}
          stroke={stroke}
          strokeWidth="9"
        />
      ))}
    </svg>
  );
}

/** Explosão de linhas (motivo "Burst") */
export function Burst({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={50 + Math.cos(a) * 18}
            y1={50 + Math.sin(a) * 18}
            x2={50 + Math.cos(a) * 46}
            y2={50 + Math.sin(a) * 46}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/** Faixas diagonais laterais inspiradas na camisa */
export function JerseyStripes({ side = "right", className = "" }: { side?: "left" | "right"; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 w-40 ${side === "right" ? "right-0" : "left-0 -scale-x-100"} ${className}`}
    >
      <div className="swoosh absolute inset-y-0 right-6 w-16 bg-brand" />
      <div className="swoosh absolute inset-y-0 right-0 w-28 bg-brand/50" />
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "split";
  tone?: "light" | "dark";
}) {
  if (align === "split") {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <div className="space-y-5">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <h2 className="text-4xl font-extrabold leading-[1.02] md:text-[3.4rem]">{title}</h2>
        </div>
        {intro && (
          <p className={`text-lg leading-relaxed ${tone === "dark" ? "text-white/70" : "text-ink/70"}`}>{intro}</p>
        )}
      </div>
    );
  }
  return (
    <div className="max-w-3xl space-y-5">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="text-4xl font-extrabold leading-[1.02] md:text-[3.4rem]">{title}</h2>
      {intro && (
        <p className={`max-w-2xl text-lg leading-relaxed ${tone === "dark" ? "text-white/70" : "text-ink/70"}`}>{intro}</p>
      )}
    </div>
  );
}

/**
 * Número que conta até o valor final, só com CSS (@property --num + counter()).
 * Aceita valores como "70+", "10h+" ou 2016. O texto real fica disponível para
 * leitores de tela; a animação é só visual.
 */
export function CountUp({ value, from = 0, className = "" }: { value: string | number; from?: number; className?: string }) {
  const str = String(value);
  const m = str.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return <span className={className}>{str}</span>;
  const [, prefix, num, suffix] = m;
  return (
    <span className={className}>
      <span className="sr-only">{str}</span>
      <span aria-hidden="true">
        {prefix}
        <span
          className="count-up tabular"
          style={{ "--to": Number(num), "--from": from } as CSSProperties}
        />
        {suffix}
      </span>
    </span>
  );
}

/** Letreiro infinito (CSS puro). O conteúdo é duplicado para o loop não ter emenda. */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap">
          <span className="display text-3xl font-extrabold tracking-tight md:text-5xl">{t}</span>
          <svg viewBox="0 0 28 32" className="h-6 w-6 shrink-0 text-brand md:h-8 md:w-8" aria-hidden="true">
            <path d="M14 1 27 8.5v15L14 31 1 23.5v-15z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/**
 * Texto que "acende" palavra por palavra conforme a página rola (.scroll-word).
 * Palavras listadas em `destaques` ganham a faixa laranja.
 */
export function ScrollWords({ text, destaques = [], className = "" }: { text: string; destaques?: string[]; className?: string }) {
  const palavras = text.split(" ");
  return (
    <p className={className}>
      {palavras.map((w, i) => {
        const limpa = w.replace(/[.,:;!?]/g, "").toLowerCase();
        const marcada = destaques.includes(limpa);
        return (
          <span key={i}>
            <span className={`scroll-word inline-block ${marcada ? "mark" : ""}`}>{w}</span>{" "}
          </span>
        );
      })}
    </p>
  );
}
