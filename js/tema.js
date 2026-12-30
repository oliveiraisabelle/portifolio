/*
  MODO CLARO E ESCURO
  Aqui só se decide qual modo usar. As cores de cada modo ficam em css/cores.css.
*/

const raiz = document.documentElement;

// Avisa o CSS que o JavaScript está funcionando
raiz.classList.add("js");

// Usa o modo que a pessoa escolheu antes. Se não escolheu, segue o aparelho.
let temaSalvo = null;
try {
  temaSalvo = localStorage.getItem("tema");
} catch {
  // Navegador sem permissão para salvar: segue o aparelho
}
const aparelhoEscuro = matchMedia("(prefers-color-scheme: dark)").matches;
raiz.dataset.tema = temaSalvo || (aparelhoEscuro ? "escuro" : "claro");

// Botão de lua e sol: troca o modo e guarda a escolha
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("tema").onclick = () => {
    raiz.dataset.tema = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
    try {
      localStorage.setItem("tema", raiz.dataset.tema);
    } catch {
      // Sem permissão para salvar: o modo vale só até fechar a página
    }
  };
});
