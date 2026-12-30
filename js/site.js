/*
  FUNCIONAMENTO DO SITE
    1. Cartões de projeto na página inicial
    2. Troca de página
    3. Troca de idioma
    4. Prints dos projetos
    5. Nome completo das ferramentas
    6. Início: o que roda quando o site abre

  Os textos ficam no index.html. Aqui só há textos que mudam sozinhos.
  A variável "raiz" (a página inteira) vem do js/tema.js.
*/

// Idioma atual: "pt" ou "en"
let idioma = "pt";

// Escolhe o texto conforme o idioma atual
const traduz = (pt, en) => (idioma === "en" ? en : pt);

/* ---------- 1. CARTÕES NA PÁGINA INICIAL ---------- */

// Copia os cartões da página Projetos, para você editar em um lugar só
document.getElementById("projetos-no-inicio").innerHTML =
  document.getElementById("lista-projetos").innerHTML;

/* ---------- 2. TROCA DE PÁGINA ---------- */

// Cada <section class="view"> do index.html é uma página.
// O endereço diz qual abrir: #sobre abre a <section id="sobre">.
const paginas = [...document.querySelectorAll(".view")];
let paginaAtual = paginas[0];

// Texto que aparece na aba do navegador
function atualizaTituloDaAba() {
  if (paginaAtual.id === "inicio") {
    document.title = traduz(
      "Isabelle Oliveira Santos, programadora de CLP e supervisório",
      "Isabelle Oliveira Santos, PLC and SCADA programmer",
    );
  } else {
    const titulo = paginaAtual.querySelector("h1").textContent.trim();
    document.title = titulo + " | Isabelle Oliveira Santos";
  }
}

function abrePagina() {
  // Se o endereço não existir, abre a primeira página (Início)
  paginaAtual = paginas.find((p) => "#" + p.id === location.hash) || paginas[0];
  paginas.forEach((p) => p.classList.toggle("ativa", p === paginaAtual));

  // Marca o item do menu. O data-menu da página diz qual é.
  document.querySelectorAll(".menu a").forEach((link) => {
    if (link.getAttribute("href") === "#" + paginaAtual.dataset.menu) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  atualizaTituloDaAba();
  scrollTo(0, 0);
}

// Roda quando a pessoa clica em um link do site
addEventListener("hashchange", () => {
  abrePagina();
  // Leva o leitor de tela para o título da página nova
  paginaAtual.querySelector("h1").focus({ preventScroll: true });
});

/* ---------- 3. TROCA DE IDIOMA ---------- */

// Guarda o português que está no index.html. O inglês está no data-en
// (textos) e no data-en-label (descrições para leitor de tela).
const textos = [...document.querySelectorAll("[data-en]")].map((item) => ({
  item,
  pt: item.textContent.trim(),
}));
const descricoes = [...document.querySelectorAll("[data-en-label]")].map(
  (item) => ({
    item,
    pt: item.getAttribute("aria-label"),
  }),
);

// Descrição do site que aparece no Google
const resumo = document.querySelector('meta[name="description"]');
const resumoPt = resumo.content;
const resumoEn =
  "Industrial automation portfolio: Rockwell and Siemens PLC programming and SCADA development in Elipse E3 and FactoryTalk View.";

// Outras partes que precisam mudar com o idioma (os prints usam)
const aoTrocarIdioma = [];

function trocaIdioma(novo) {
  idioma = novo;
  raiz.lang = traduz("pt-BR", "en");
  textos.forEach(
    ({ item, pt }) => (item.textContent = traduz(pt, item.dataset.en)),
  );
  descricoes.forEach(({ item, pt }) =>
    item.setAttribute("aria-label", traduz(pt, item.dataset.enLabel)),
  );
  resumo.content = traduz(resumoPt, resumoEn);
  document.querySelectorAll("[data-idioma]").forEach((botao) => {
    botao.setAttribute("aria-pressed", botao.dataset.idioma === novo);
  });
  atualizaTituloDaAba();
  aoTrocarIdioma.forEach((funcao) => funcao());
}

// Botões PT e EN: trocam o idioma, guardam a escolha e atualizam o endereço
document.querySelectorAll("[data-idioma]").forEach((botao) => {
  botao.onclick = () => {
    trocaIdioma(botao.dataset.idioma);
    try {
      localStorage.setItem("idioma", idioma);
      const endereco = new URL(location.href);
      endereco.searchParams.set("lang", idioma);
      history.replaceState(null, "", endereco);
    } catch {
      // Sem permissão para salvar: o idioma vale só até fechar a página
    }
  };
});

/* ---------- 4. PRINTS DOS PROJETOS ---------- */

// Procura até 3 prints por projeto na pasta img, por exemplo
// img/celula-automotiva-1.png. Se achar, coloca no lugar do desenho.
function carregaImagem(endereco) {
  return new Promise((pronto) => {
    const imagem = new Image();
    imagem.onload = () => pronto(imagem);
    imagem.onerror = () => pronto(null); // não existe: segue sem ela
    imagem.src = endereco;
  });
}

document.querySelectorAll("[data-prints]").forEach(async (figura) => {
  const nome = figura.dataset.prints;
  const imagens = await Promise.all(
    [1, 2, 3].map((n) => carregaImagem(`img/${nome}-${n}.png`)),
  );
  const prints = imagens.filter(Boolean);
  if (!prints.length) return; // sem prints: fica o desenho

  figura.querySelector(".quadro").replaceWith(...prints);

  const atualizaLegenda = () => {
    prints.forEach((print, i) => {
      const numero = i ? traduz(", imagem ", ", image ") + (i + 1) : "";
      print.alt = traduz(figura.dataset.alt, figura.dataset.altEn) + numero;
    });
    figura.querySelector("figcaption").textContent = traduz(
      "Tela do projeto, com nomes e dados genéricos.",
      "Project screen, with generic names and data.",
    );
  };
  aoTrocarIdioma.push(atualizaLegenda);
  atualizaLegenda();
});

/* ---------- 5. NOME COMPLETO DAS FERRAMENTAS ---------- */

// Quem mostra o nome é o CSS (.icone::after). Aqui só garante que o toque
// abre o nome em todos os celulares e que a tecla Esc fecha.
document.querySelectorAll(".icone").forEach((icone) => {
  icone.onclick = () => icone.focus();
  icone.onkeydown = (tecla) => {
    if (tecla.key === "Escape") icone.blur();
  };
});

/* ---------- 6. INÍCIO ---------- */

abrePagina();

// Idioma ao abrir: 1º o do link (?lang=en), 2º a última escolha, 3º o do navegador
let idiomaSalvo = null;
try {
  idiomaSalvo = localStorage.getItem("idioma");
} catch {
  // Sem permissão para ler: usa o link ou o navegador
}
const idiomaDoLink = new URLSearchParams(location.search).get("lang");
const idiomaDoNavegador = /^pt/i.test(navigator.language) ? "pt" : "en";
const valido = (v) => v === "pt" || v === "en";
trocaIdioma([idiomaDoLink, idiomaSalvo].find(valido) || idiomaDoNavegador);
