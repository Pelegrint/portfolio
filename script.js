// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBtn.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Efeito de digitação no título
const frases = [
  "sites institucionais",
  "landing pages que captam clientes",
  "páginas com botão de WhatsApp",
  "automações simples em Python",
];
const alvo = document.getElementById("digitando");
let fraseAtual = 0;
let letraAtual = frases[0].length;
let apagando = false;

function digitar() {
  const frase = frases[fraseAtual];
  alvo.textContent = frase.slice(0, letraAtual);

  let espera = apagando ? 35 : 70;
  if (!apagando && letraAtual === frase.length) {
    espera = 1800;
    apagando = true;
  } else if (apagando && letraAtual === 0) {
    apagando = false;
    fraseAtual = (fraseAtual + 1) % frases.length;
    espera = 350;
  } else {
    letraAtual += apagando ? -1 : 1;
  }
  setTimeout(digitar, espera);
}
setTimeout(digitar, 1600);

// Revela as seções ao rolar a página
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".revelar").forEach((secao) => observador.observe(secao));

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Formulário de contato: valida e monta a mensagem pronta para copiar
const form = document.getElementById("formContato");
const erro = document.getElementById("erroForm");
const pronta = document.getElementById("mensagemPronta");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const tipo = document.getElementById("tipo").value;
  const detalhes = document.getElementById("detalhes").value.trim();

  if (!nome || !tipo) {
    erro.textContent = "Preencha seu nome e o tipo de projeto.";
    pronta.textContent = "";
    return;
  }

  erro.textContent = "";
  pronta.textContent =
    `Mensagem pronta para copiar:\n"Olá, Iury! Meu nome é ${nome}. Preciso de: ${tipo}.` +
    (detalhes ? ` ${detalhes}` : "") +
    ` Pode me passar prazo e valor?"`;
});
