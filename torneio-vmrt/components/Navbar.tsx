"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { tournamentYears } from "@/lib/site";
import { Logo, ArrowCircle } from "@/components/ui";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const torneioActive = pathname.startsWith("/torneio");

  // Fecha o menu ao trocar de rota (ajuste de estado durante a renderização,
  // padrão recomendado pelo React em vez de setState dentro de um effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    dropdownRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        dropdownRef.current?.removeAttribute("open");
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        dropdownRef.current.removeAttribute("open");
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const pill = (active: boolean) =>
    `relative isolate inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
      active ? "text-ink" : "text-ink/75 hover:bg-ink/[0.06] hover:text-ink"
    }`;

  // Fundo laranja do link ativo. O view-transition-name faz a pílula
  // "deslizar" de um link para outro quando a página muda.
  const indicator = (active: boolean) =>
    active ? (
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full bg-brand"
        style={{ viewTransitionName: "nav-pill" }}
      />
    ) : null;

  return (
    <>
      <header className="vt-header header-scroll sticky top-0 z-40 w-full bg-base-100 py-4">
        <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-[3px] bg-brand" />
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          <Link
            href="/"
            aria-label="VMRT – página inicial"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Logo size={38} />
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border-[1.5px] border-ink/15 bg-paper/70 p-1.5 lg:flex">
            <li>
              <Link href="/" className={pill(isActive("/"))} aria-current={isActive("/") ? "page" : undefined}>
                {indicator(isActive("/"))}
                Início
              </Link>
            </li>
            <li>
              <Link href="/sobre" className={pill(isActive("/sobre"))} aria-current={isActive("/sobre") ? "page" : undefined}>
                {indicator(isActive("/sobre"))}
                Sobre
              </Link>
            </li>
            <li>
              <details ref={dropdownRef} className="group relative">
                <summary className={`${pill(torneioActive)} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                  {indicator(torneioActive)}
                  Torneio
                  <ChevronDown size={15} className="transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <ul className="dropdown-panel absolute left-1/2 top-full mt-3 w-60 rounded-3xl border-[1.5px] border-ink/10 bg-paper p-2 shadow-[0_24px_48px_-16px_rgba(20,20,20,0.25)]">
                  {tournamentYears.map((year, i) => {
                    const active = pathname === `/torneio/${year}`;
                    return (
                      <li key={year}>
                        <Link
                          href={`/torneio/${year}`}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                            active ? "bg-brand text-ink" : "hover:bg-sand"
                          }`}
                        >
                          <span className="display tabular text-lg">{year}</span>
                          <span className={`text-xs font-medium ${active ? "text-ink/70" : "text-ink/50"}`}>
                            {i === 0 ? "Edição atual" : "Resultados"}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            </li>
            <li>
              <Link href="/galeria" className={pill(isActive("/galeria"))} aria-current={isActive("/galeria") ? "page" : undefined}>
                {indicator(isActive("/galeria"))}
                Galeria
              </Link>
            </li>
            <li>
              <Link href="/contato" className={pill(isActive("/contato"))} aria-current={isActive("/contato") ? "page" : undefined}>
                {indicator(isActive("/contato"))}
                Contato
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={`/torneio/${tournamentYears[0]}`}
              className="group hidden items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition hover:bg-black sm:inline-flex"
            >
              Torneio {tournamentYears[0]}
              <ArrowCircle tone="brand" size="sm" />
            </Link>
            <button
              type="button"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen(true)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-ink transition hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* MENU MOBILE */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-0 z-50 flex flex-col overflow-hidden bg-ink text-white transition-[clip-path] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] lg:hidden ${
          open ? "menu-open [clip-path:circle(150%_at_100%_0)]" : "[clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        <div className="pattern-hex hex-drift fade-up pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-40" />
        <div className="relative flex items-center justify-between px-4 py-4 sm:px-6">
          <Logo variant="claro" size={38} />
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-white transition hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="relative flex-1 space-y-1 overflow-y-auto px-4 pt-6 sm:px-6">
          {[
            { href: "/", label: "Início" },
            { href: "/sobre", label: "Sobre" },
            { href: "/galeria", label: "Galeria" },
            { href: "/contato", label: "Contato" },
          ].map((l, i) => (
            <li key={l.href} className="menu-item" style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`display flex items-center justify-between py-2 text-5xl font-extrabold tracking-tight transition-colors ${
                  isActive(l.href) ? "text-brand" : "hover:text-brand"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="menu-item pt-8" style={{ "--i": 4 } as React.CSSProperties}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Torneio VMRT</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tournamentYears.map((y) => (
                <li key={y}>
                  <Link
                    href={`/torneio/${y}`}
                    className={`display tabular inline-flex rounded-full border-[1.5px] px-5 py-2.5 text-lg font-bold transition ${
                      pathname === `/torneio/${y}`
                        ? "border-brand bg-brand text-ink"
                        : "border-white/40 hover:border-white"
                    }`}
                  >
                    {y}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </>
  );
}
