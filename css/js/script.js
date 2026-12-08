const WHATSAPP_NUMERO = "5585989021099";

function criarLinkWhatsApp(mensagem) {
  const textoCodificado = encodeURIComponent(mensagem);
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${textoCodificado}`;
}

function adicionarBotaoFlutuanteWhatsApp() {
  if (!document.body || document.querySelector(".whats-flutuante")) {
    return;
  }

  const botao = document.createElement("a");
  botao.href = criarLinkWhatsApp(
    "Olá! Vim pelo site da R@sec Informática e gostaria de atendimento."
  );
  botao.target = "_blank";
  botao.rel = "noopener noreferrer";
  botao.className = "whats-flutuante";
  botao.setAttribute("aria-label", "Falar com a R@sec Informática no WhatsApp");
  botao.textContent = "WhatsApp";

  document.body.appendChild(botao);
}

function destacarLinkAtivoAoRolar() {
  const secoes = document.querySelectorAll("section[id], footer[id]");
  const linksMenu = document.querySelectorAll(".menu a");

  window.addEventListener("scroll", () => {
    let secaoAtual = "";

    secoes.forEach((secao) => {
      const topoSecao = secao.offsetTop - 110;
      if (window.scrollY >= topoSecao) {
        secaoAtual = secao.getAttribute("id");
      }
    });

    linksMenu.forEach((link) => {
      link.classList.remove("ativo");
      if (link.getAttribute("href") === `#${secaoAtual}`) {
        link.classList.add("ativo");
      }
    });
  });
}

function iniciarScript() {
  adicionarBotaoFlutuanteWhatsApp();
  destacarLinkAtivoAoRolar();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarScript);
} else {
  iniciarScript();
}