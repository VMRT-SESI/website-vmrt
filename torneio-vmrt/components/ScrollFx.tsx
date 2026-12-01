"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SCROLL_EFFECTS, type Fase } from "@/lib/scroll-effects";

/*
  Polyfill das animações dirigidas pelo scroll.

  Só roda quando o <html> tem a classe .fx-poly, ou seja, quando o navegador
  NÃO suporta animation-timeline (Firefox, Safari antigo). Ele calcula o
  progresso de cada elemento na mesma faixa usada no CSS (entry/cover/exit/
  contain) e grava em --p. O CSS usa --p para posicionar a animação pausada
  com animation-delay negativo, reaproveitando os mesmos @keyframes.
*/

type Item = { el: HTMLElement; faixa: [Fase, number, Fase, number]; alvo?: HTMLElement };

// Posição do topo do elemento (em px, relativa à viewport) em cada ponto da faixa
function topEm(fase: Fase, pct: number, h: number, vh: number) {
  const x = pct / 100;
  const lerp = (a: number, b: number) => a + x * (b - a);
  switch (fase) {
    case "entry":
      return lerp(vh, h <= vh ? vh - h : 0);
    case "exit":
      return lerp(h <= vh ? 0 : vh - h, -h);
    case "contain":
      return h > vh ? lerp(0, vh - h) : lerp(vh - h, 0);
    case "cover":
    default:
      return lerp(vh, -h);
  }
}

function progresso(item: Item, vh: number) {
  const ref = item.alvo ?? item.el;
  const r = ref.getBoundingClientRect();
  const [f0, p0, f1, p1] = item.faixa;
  const t0 = topEm(f0, p0, r.height, vh);
  const t1 = topEm(f1, p1, r.height, vh);
  if (t0 === t1) return r.top <= t1 ? 1 : 0;
  return Math.min(1, Math.max(0, (t0 - r.top) / (t0 - t1)));
}

function coletar(): Item[] {
  const itens: Item[] = [];
  for (const [cls, faixa] of Object.entries(SCROLL_EFFECTS)) {
    document.querySelectorAll<HTMLElement>(`.${cls}`).forEach((el) => itens.push({ el, faixa }));
  }
  // Cascata: cada filho começa um pouco depois (igual ao CSS)
  document.querySelectorAll<HTMLElement>(".stagger > *").forEach((el) => {
    const i = Math.min(6, Array.prototype.indexOf.call(el.parentElement!.children, el));
    itens.push({ el, faixa: ["entry", i * 6, "entry", 60 + i * 6] });
  });
  // Trilho horizontal: progresso vem da seção alta (.hscroll)
  document.querySelectorAll<HTMLElement>(".hscroll-track, .hscroll-progress").forEach((el) => {
    const alvo = el.closest<HTMLElement>(".hscroll") ?? undefined;
    itens.push({ el, faixa: ["contain", 5, "contain", 95], alvo });
  });
  return itens;
}

export default function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("fx-poly")) return;

    let itens = coletar();
    const header = document.querySelector<HTMLElement>(".header-scroll");
    const barra = document.querySelector<HTMLElement>(".scroll-progress");
    let raf = 0;

    const atualizar = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const item of itens) {
        item.el.style.setProperty("--p", progresso(item, vh).toFixed(4));
      }
      const y = window.scrollY;
      const max = Math.max(1, root.scrollHeight - vh);
      header?.style.setProperty("--p", Math.min(1, y / 120).toFixed(4));
      barra?.style.setProperty("--p", Math.min(1, y / max).toFixed(4));
    };
    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(atualizar);
    };

    // A página nova pode montar depois da navegação: recoleta quando o DOM muda
    const mo = new MutationObserver(() => {
      itens = coletar();
      agendar();
    });
    mo.observe(document.getElementById("conteudo") ?? document.body, { childList: true, subtree: true });

    atualizar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, [pathname]);

  return null;
}
