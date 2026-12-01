export const FOUNDED = 2016;

export const tournamentYears = [2026, 2025, 2024, 2023];

export const contato = {
  email: "vmrt4075@gmail.com",
  github: "https://github.com/VMRT-SESI",
  escola: "SESI 402 Centro Educacional",
  rua: "Rua Julio Felipe Guedes, 138",
  bairro: "Vila das Mercês • São Paulo – SP",
  mapa: "https://www.google.com/maps/search/?api=1&query=Rua+Julio+Felipe+Guedes+138+Vila+das+Merc%C3%AAs+S%C3%A3o+Paulo",
};

export const redes = [
  { nome: "Instagram", usuario: "@sesivmrt", href: "https://www.instagram.com/sesivmrt", icon: "fi fi-brands-instagram" },
  { nome: "TikTok", usuario: "@sesi.vmrt", href: "https://www.tiktok.com/@sesi.vmrt", icon: "fi fi-brands-tik-tok" },
  { nome: "Facebook", usuario: "SESIVMRT", href: "https://www.facebook.com/SESIVMRT/", icon: "fi fi-brands-facebook" },
  { nome: "GitHub", usuario: "VMRT-SESI", href: "https://github.com/VMRT-SESI", icon: "fi fi-brands-github" },
];

/* ===================================================================
   CONQUISTAS
   Cada item é uma temporada em uma competição.

   Como usar:
   - destaque: true      → a temporada vira um card em evidência (qualquer ano).
   - premios             → prêmios recebidos; colocacao (1, 2, 3) mostra medalha.
   - percurso            → etapas disputadas, em ordem. Use
                           status: "classificada" quando a equipe avançou
                           daquela etapa para a próxima, e "campea" para título.

   Exemplo de avanço de etapa:
   percurso: [
     { etapa: "Regional", status: "classificada", detalhe: "Vaga para o Nacional" },
     { etapa: "Nacional", status: "disputada" },
   ]
   =================================================================== */

export type Etapa = "Campeonato interno" | "Regional" | "Estadual" | "Nacional" | "Internacional";

export type Premio = {
  titulo: string;
  etapa?: Etapa;
  colocacao?: 1 | 2 | 3;
};

export type EtapaPercurso = {
  etapa: Etapa;
  status: "disputada" | "classificada" | "campea";
  detalhe?: string;
};

export type Temporada = {
  ano: number;
  competicao: "FLL" | "OBR";
  destaque?: boolean;
  resumo?: string;
  premios: Premio[];
  percurso?: EtapaPercurso[];
};

export const temporadas: Temporada[] = [
  {
    ano: 2025,
    competicao: "FLL",
    destaque: true,
    resumo: "Dois primeiros lugares na etapa Regional na mesma temporada.",
    premios: [
      { titulo: "Desafio de Mesa", etapa: "Regional", colocacao: 1 },
      { titulo: "Design do Robô", etapa: "Regional", colocacao: 1 },
      { titulo: "Prêmio Core Values", etapa: "Campeonato interno" },
    ],
    percurso: [
      { etapa: "Regional", status: "disputada", detalhe: "1º lugar em 2 categorias" },
    ],
  },
  {
    ano: 2024,
    competicao: "FLL",
    premios: [{ titulo: "Prêmio Projeto de Inovação", etapa: "Campeonato interno" }],
  },
  {
    ano: 2022,
    competicao: "OBR",
    premios: [{ titulo: "Prêmio de Inovação" }],
  },
  {
    ano: 2019,
    competicao: "FLL",
    premios: [{ titulo: "Prêmio Gracious Professionalism" }],
  },
  {
    ano: 2018,
    competicao: "FLL",
    premios: [{ titulo: "Prêmio Inspiração" }],
  },
];

/** Total de prêmios em todas as temporadas */
export const totalPremios = temporadas.reduce((n, t) => n + t.premios.length, 0);
