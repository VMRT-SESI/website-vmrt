export type Resultado = { categoria: string; equipe: string };

export type Disputa = {
  tipo: "Interno" | "Externo";
  data: string;
  equipes: string[];
  vencedores: Resultado[];
  capa: string;
};

export type Edicao = {
  ano: number;
  temporada: string;
  temporadaFLL: string;
  titulo: string;
  resumo: string;
  sobre: string;
  video: string;
  numeros: { valor: string; label: string }[];
  disputas: Disputa[];
  aberto: boolean;
};

export const edicoes: Edicao[] = [
  {
    ano: 2026,
    temporada: "Unearthed",
    temporadaFLL: "2025–2026",
    titulo: "Desenterrando o passado",
    resumo:
      "Na temporada Unearthed, as equipes viraram arqueólogas e paleontólogas: o desafio era usar tecnologia para escavar, reconstruir artefatos e revelar o que o tempo enterrou.",
    sobre:
      "Os desafios simulam as dificuldades enfrentadas por arqueólogos e paleontólogos. As equipes exploraram como a tecnologia pode ajudar a superar obstáculos, reconstruir artefatos e revelar segredos enterrados, aprendendo e criando juntas ao longo do caminho.",
    video: "https://www.youtube.com/embed/SGzJsg4UJ8Y",
    numeros: [
      { valor: "70+", label: "competidores" },
      { valor: "12", label: "robôs na mesa" },
      { valor: "10h+", label: "de torneio" },
    ],
    disputas: [
      {
        tipo: "Externo",
        data: "16 de junho",
        capa: "/albums/10.jpg",
        equipes: ["Asgard", "Tatubóticos", "Robonáticos", "VMRT", "Robot Hunters", "TECNOBOT"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "Robot Hunters" },
          { categoria: "Desafio de Mesa", equipe: "VMRT" },
          { categoria: "Projeto de Inovação", equipe: "VMRT" },
          { categoria: "Design do Robô", equipe: "Tatubóticos" },
          { categoria: "Core Values", equipe: "TECNOBOT" },
        ],
      },
      {
        tipo: "Interno",
        data: "18 de junho",
        capa: "/albums/9.jpg",
        equipes: ["Spider Squad", "Faith and Dragons", "SBR", "Fire Dragon", "Golden Experience", "Gothan Bat"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "Gothan Bat" },
          { categoria: "Desafio de Mesa", equipe: "SBR" },
          { categoria: "Projeto de Inovação", equipe: "Gothan Bat" },
          { categoria: "Design do Robô", equipe: "Faith and Dragons" },
          { categoria: "Core Values", equipe: "Golden Experience" },
        ],
      },
    ],
    aberto: false,
  },
  {
    ano: 2025,
    temporada: "Submerged",
    temporadaFLL: "2024–2025",
    titulo: "Mergulhando no desconhecido",
    resumo:
      "Na temporada Submerged, as equipes mergulharam nos oceanos para buscar soluções para problemas reais da vida marinha e das comunidades costeiras.",
    sobre:
      "A temporada convidou os competidores a explorar os ecossistemas marinhos: proteger a biodiversidade, restaurar habitats submersos e entender o impacto das ações humanas no oceano.",
    video: "https://www.youtube.com/embed/Zof_mKRabtU",
    numeros: [
      { valor: "60+", label: "competidores" },
      { valor: "11", label: "robôs na mesa" },
      { valor: "8h+", label: "de torneio" },
    ],
    disputas: [
      {
        tipo: "Interno",
        data: "24 de junho",
        capa: "/albums/3.png",
        equipes: ["Legends Wolf", "Magic Bloom", "Robótica I.A. Teens", "SESI Stars", "The Bubbles Squad"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "SESI Stars" },
          { categoria: "Desafio de Mesa", equipe: "Magic Bloom" },
          { categoria: "Projeto de Inovação", equipe: "Legends Wolf" },
          { categoria: "Design do Robô", equipe: "Robótica I.A. Teens" },
          { categoria: "Core Values", equipe: "SESI Stars" },
        ],
      },
      {
        tipo: "Externo",
        data: "26 de junho",
        capa: "/albums/2.png",
        equipes: ["BB8", "MORVAN", "Santllers", "Tech Ninjas", "TECHNOBOT", "VMRT"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "BB8" },
          { categoria: "Desafio de Mesa", equipe: "Santllers" },
          { categoria: "Projeto de Inovação", equipe: "MORVAN" },
          { categoria: "Design do Robô", equipe: "BB8" },
          { categoria: "Core Values", equipe: "VMRT" },
        ],
      },
    ],
    aberto: false,
  },
  {
    ano: 2024,
    temporada: "Masterpiece",
    temporadaFLL: "2023–2024",
    titulo: "Arte, tecnologia e acesso",
    resumo:
      "Na temporada Masterpiece, as equipes investigaram como a tecnologia pode tornar a arte, os hobbies e as formas de expressão mais acessíveis para todo mundo.",
    sobre:
      "A proposta levou os competidores a olhar para os próprios hobbies, paixões e formas de expressão e identificar barreiras de acesso e inclusão. A partir disso, cada equipe buscou uma solução inovadora para um problema real.",
    video: "https://www.youtube.com/embed/QArg43rCMBA",
    numeros: [
      { valor: "60+", label: "competidores" },
      { valor: "13", label: "robôs na mesa" },
      { valor: "8h+", label: "de torneio" },
    ],
    disputas: [
      {
        tipo: "Interno",
        data: "25 de junho",
        capa: "/albums/7.png",
        equipes: ["Androids", "Capiguri", "Corações de Ferro", "Esquiletes", "Four Talents", "Lunáticos", "Os Teslas"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "Four Talents" },
          { categoria: "Desafio de Mesa", equipe: "Capiguri" },
          { categoria: "Projeto de Inovação", equipe: "Corações de Ferro" },
          { categoria: "Design do Robô", equipe: "Esquiletes" },
          { categoria: "Core Values", equipe: "Four Talents" },
        ],
      },
      {
        tipo: "Externo",
        data: "27 de junho",
        capa: "/albums/6.png",
        equipes: ["VMRT", "Robonáticos", "Sparkos", "MORVAN", "Tracktanas", "Tech Ninjas"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "MORVAN" },
          { categoria: "Desafio de Mesa", equipe: "MORVAN" },
          { categoria: "Projeto de Inovação", equipe: "VMRT" },
          { categoria: "Design do Robô", equipe: "Robonáticos" },
          { categoria: "Core Values", equipe: "Sparkos" },
        ],
      },
    ],
    aberto: false,
  },
  {
    ano: 2023,
    temporada: "Superpowered",
    temporadaFLL: "2022–2023",
    titulo: "A primeira edição",
    resumo:
      "Foi aqui que tudo começou. Na temporada Superpowered, as equipes estudaram o papel da energia no dia a dia e buscaram soluções mais eficientes.",
    sobre:
      "A primeira edição do Torneio VMRT foi interna e reuniu quatro equipes. O tema desafiou os estudantes a entender a importância da energia no cotidiano e a desenvolver soluções ligadas a inovação, eficiência e impacto social.",
    video: "https://www.youtube.com/embed/okR1AMFNV3Q",
    numeros: [
      { valor: "16", label: "competidores" },
      { valor: "4", label: "robôs na mesa" },
    ],
    disputas: [
      {
        tipo: "Interno",
        data: "28 de junho",
        capa: "/albums/8.png",
        equipes: ["Black Titans", "Ice Red", "Tex Six", "Quinteto Robótico"],
        vencedores: [
          { categoria: "Champion’s Award", equipe: "Ice Red" },
          { categoria: "Desafio de Mesa", equipe: "Black Titans" },
          { categoria: "Projeto de Inovação", equipe: "Tex Six" },
          { categoria: "Design do Robô", equipe: "Ice Red" },
          { categoria: "Core Values", equipe: "Quinteto Robótico" },
        ],
      },
    ],
    aberto: false,
  },
];

export function getEdicao(ano: number) {
  return edicoes.find((e) => e.ano === ano);
}

export function rotuloDisputa(tipo: Disputa["tipo"]) {
  return tipo === "Interno" ? "Disputa interna" : "Disputa externa";
}
