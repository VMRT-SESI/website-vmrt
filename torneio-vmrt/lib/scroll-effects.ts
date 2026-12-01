// Gerado da mesma tabela que o CSS de animações (app/globals.css).
// Faixas no formato do animation-range: [fase, %] → [fase, %].
export type Fase = "entry" | "exit" | "cover" | "contain";
export type Faixa = [Fase, number, Fase, number];

export const SCROLL_EFFECTS: Record<string, Faixa> = {
  "reveal": ["entry", 0, "entry", 70],
  "reveal-scale": ["entry", 0, "cover", 35],
  "reveal-clip": ["entry", 0, "cover", 40],
  "reveal-left": ["entry", 0, "entry", 80],
  "reveal-right": ["entry", 0, "entry", 80],
  "reveal-tilt": ["entry", 0, "cover", 30],
  "stack-card": ["entry", 0, "entry", 100],
  "row-light": ["entry", 60, "cover", 40],
  "scroll-word": ["cover", 25, "cover", 45],
  "focus-center": ["cover", 0, "cover", 100],
  "text-fill": ["entry", 30, "cover", 55],
  "count-up": ["entry", 10, "cover", 40],
  "dot-pop": ["cover", 35, "cover", 50],
  "draw-line": ["cover", 10, "cover", 75],
  "parallax-out": ["exit", 0, "exit", 100],
  "img-drift": ["cover", 0, "cover", 100],
  "hero-shrink": ["exit", 0, "exit", 90],
  "hero-img-parallax": ["exit", 0, "exit", 100],
  "parallax": ["cover", 0, "cover", 100],
};
