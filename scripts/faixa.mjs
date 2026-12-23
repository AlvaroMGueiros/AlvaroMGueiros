// Desenha a faixa do topo do README: nome, cargo e a carreira em barras com datas reais.
// Uso: node scripts/faixa.mjs
import { writeFileSync } from "node:fs";

const mes = (ano, m) => ano * 12 + m - 1;
const INICIO = mes(2022, 1);
const FIM = mes(2027, 2);

// de e ate são meses inteiros; sem "ate", é o trabalho atual
const CARREIRA = [
  { nome: "UFAPE", de: mes(2022, 1), ate: mes(2026, 12), estudo: true },
  { nome: "Show Tecnologia", de: mes(2023, 5), ate: mes(2025, 4) },
  { nome: "DIMASTEC", de: mes(2025, 4), ate: mes(2026, 8) },
  { nome: "Liga Labs", de: mes(2026, 4), ate: mes(2026, 11) },
  { nome: "NTT DATA", de: mes(2026, 12), atual: true },
];

const FONTE = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

function faixa({ largura, margem, nome, cargo, topoBarras, passo, rotulo, colunaNomes, altura }) {
  const x0 = margem + colunaNomes;
  const x = m => x0 + ((m - INICIO) / (FIM - INICIO)) * (largura - margem - x0);
  const fundo = topoBarras + CARREIRA.length * passo;
  const linhas = [2022, 2023, 2024, 2025, 2026, 2027].map(ano => {
    const px = x(mes(ano, 1)).toFixed(1);
    const cabe = Number(px) + rotulo * 2.4 < largura;
    return `<path d="M${px} ${topoBarras - 6}V${fundo}" stroke="#fff" stroke-opacity=".2"/>${cabe ? `<text x="${px}" y="${topoBarras - 16}" font-size="${rotulo}" fill="#fff" fill-opacity=".8">${ano}</text>` : ""}`;
  });
  const barras = CARREIRA.map((c, i) => {
    const y = topoBarras + i * passo;
    const h = passo - 10;
    const de = x(c.de);
    const ate = c.atual ? largura : x(c.ate + 1);
    const cor = c.atual ? "#fff" : c.estudo ? 'none" stroke="#fff" stroke-opacity=".7' : '#fff" fill-opacity=".45';
    return `<text x="${margem}" y="${y + h / 2 + rotulo * 0.36}" font-size="${rotulo}" fill="#fff" font-weight="${c.atual ? 600 : 400}">${c.nome}</text>
<rect x="${de.toFixed(1)}" y="${y}" width="${(ate - de).toFixed(1)}" height="${h}" rx="3" fill="${cor}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}" font-family="${FONTE}">
<clipPath id="c"><rect width="${largura}" height="${altura}" rx="12"/></clipPath>
<g clip-path="url(#c)">
<rect width="${largura}" height="${altura}" fill="#2551f4"/>
<text x="${margem - 2}" y="${nome.y}" font-size="${nome.t}" font-weight="600" letter-spacing="${(-nome.t * 0.03).toFixed(1)}" fill="#fff">Álvaro Miguel</text>
${cargo.linhas.map((l, i) => `<text x="${margem}" y="${cargo.y + i * cargo.t * 1.4}" font-size="${cargo.t}" fill="#fff">${l}</text>`).join("\n")}
${linhas.join("\n")}
${barras.join("\n")}
</g>
</svg>
`;
}

writeFileSync("assets/faixa.svg", faixa({
  largura: 1000, altura: 416, margem: 48, colunaNomes: 164, topoBarras: 218, passo: 34, rotulo: 16,
  nome: { t: 64, y: 98 },
  cargo: { t: 22, y: 140, linhas: ["Engenheiro de software full stack, com foco em back-end"] },
}));
writeFileSync("assets/faixa-celular.svg", faixa({
  largura: 480, altura: 392, margem: 24, colunaNomes: 128, topoBarras: 200, passo: 34, rotulo: 15,
  nome: { t: 46, y: 70 },
  cargo: { t: 19, y: 106, linhas: ["Engenheiro de software full stack,", "com foco em back-end"] },
}));
