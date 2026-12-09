const WHATSAPP_NUMERO = "5585989021099";

const INFORMACOES_CATEGORIA = {
  toners: {
    titulo: "Por que investir em toner e recarga de qualidade?",
    motivo:
      "Em impressoras a laser, o uso de pó inadequado ou cartucho mal recondicionado pode deixar páginas manchadas, espalhar resíduo interno e acelerar o desgaste de fusores e cilindros.",
    beneficios: [
      "Redução no custo por página sem abrir mão da nitidez",
      "Aproveitamento responsável da carcaça do cartucho",
      "Mais estabilidade em volumes altos de impressão"
    ]
  },
  cartuchos: {
    titulo: "Por que cuidar bem de cartuchos e tintas?",
    motivo:
      "Tinta de baixa qualidade ou longos períodos sem uso podem ressecar ou entupir a cabeça de impressão, gerando falhas em cores, listras e necessidade de limpeza excessiva.",
    beneficios: [
      "Cores mais fiéis e impressão contínua no dia a dia",
      "Menor risco de entupimento e falhas nas linhas",
      "Economia na reposição frequente para casa ou escritório"
    ]
  },
  escritorio: {
    titulo: "Por que centralizar suprimentos e material de escritório?",
    motivo:
      "A falta de papel, grampos ou itens básicos de rotina interrompe atendimentos, emissões e tarefas administrativas no meio do expediente.",
    beneficios: [
      "Praticidade de pedir junto com recargas e manutenção",
      "Menos deslocamentos e mais agilidade na rotina",
      "Atendimento direto com coleta e entrega grátis"
    ]
  },
  pecas: {
    titulo: "Por que fazer manutenção preventiva e troca de peças?",
    motivo:
      "Acúmulo de poeira, resíduos de toner e roletes desgastados provocam atolamentos de papel, ruídos e falhas que tendem a se agravar quando ignoradas.",
    beneficios: [
      "Previne paradas inesperadas no momento de imprimir",
      "Prolonga a vida útil da impressora e dos componentes",
      "Diagnóstico técnico antes de gastar com peças desnecessárias"
    ]
  }
};

const SUPRIMENTOS = [
  {
    id: 1,
    nome: "Recarga de Toner Laser",
    categoria: "toners",
    etiqueta: "Toners",
    icone: "toner",
    descricao: "Recarga limpa e testada com pó de qualidade para impressão nítida e sem falhas.",
    mensagemWhatsApp:
      "Olá! Vim pelo site da R@sec Informática e quero cotar recarga de toner. Modelo da impressora: "
  },
  {
    id: 2,
    nome: "Toners Compatíveis e Originais",
    categoria: "toners",
    etiqueta: "Toners",
    icone: "toner",
    descricao: "Consulte disponibilidade para impressoras laser de escritório e uso doméstico.",
    mensagemWhatsApp:
      "Olá! Gostaria de consultar disponibilidade de toner para minha impressora na R@sec Informática. Modelo: "
  },
  {
    id: 3,
    nome: "Recarga de Cartuchos Jato de Tinta",
    categoria: "cartuchos",
    etiqueta: "Cartuchos e Tintas",
    icone: "cartucho",
    descricao: "Recarga de cartuchos coloridos e pretos com teste de impressão.",
    mensagemWhatsApp:
      "Olá! Quero saber o valor para recarga de cartucho de tinta na R@sec Informática. Modelo: "
  },
  {
    id: 4,
    nome: "Tintas para Tanque / Bulk Ink",
    categoria: "cartuchos",
    etiqueta: "Cartuchos e Tintas",
    icone: "cartucho",
    descricao: "Tintas para reposição em impressoras tanque de tinta com ótimo rendimento.",
    mensagemWhatsApp:
      "Olá! Gostaria de consultar tintas para impressora tanque de tinta na R@sec Informática. Modelo: "
  },
  {
    id: 7,
    nome: "Papel A4 e Material de Escritório",
    categoria: "escritorio",
    etiqueta: "Material de Escritório",
    icone: "escritorio",
    imagem: "img/servico-suprimentos.png",
    descricao: "Resmas de papel, grampeadores, fitas, blocos e itens essenciais de papelaria.",
    mensagemWhatsApp:
      "Olá! Vim pelo site da R@sec Informática e gostaria de consultar suprimentos e material de escritório: "
  },
  {
    id: 5,
    nome: "Manutenção e Limpeza de Impressoras",
    categoria: "pecas",
    etiqueta: "Manutenção e Peças",
    icone: "pecas",
    descricao: "Limpeza interna, desobstrução e revisão para evitar atolamentos e falhas.",
    mensagemWhatsApp:
      "Olá! Preciso de manutenção ou limpeza de impressora na R@sec Informática. Modelo e defeito: "
  },
  {
    id: 6,
    nome: "Roletes, Fusores e Suprimentos Técnicos",
    categoria: "pecas",
    etiqueta: "Manutenção e Peças",
    icone: "pecas",
    descricao: "Troca de componentes desgastados e avaliação técnica com coleta e entrega grátis.",
    mensagemWhatsApp:
      "Olá! Quero verificar peças ou reparo de impressora na R@sec Informática. Modelo: "
  }
];

function obterSvgSuprimento(tipo) {
  if (tipo === "toner") {
    return `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="4" y="7" width="16" height="10" rx="2" />
        <path d="M8 7V5h8v2" />
        <path d="M9 12h6" />
      </svg>
    `;
  }
  if (tipo === "cartucho") {
    return `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    `;
  }
  if (tipo === "escritorio") {
    return `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  `;
}

function criarLinkWhatsApp(mensagem) {
  const textoCodificado = encodeURIComponent(mensagem);
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${textoCodificado}`;
}

function renderizarInfoCategoria(categoriaSelecionada) {
  const caixaInfo = document.getElementById("info-categoria");
  if (!caixaInfo) {
    return;
  }

  const dados = INFORMACOES_CATEGORIA[categoriaSelecionada];
  if (!dados) {
    caixaInfo.hidden = true;
    caixaInfo.innerHTML = "";
    return;
  }

  const itensBeneficio = dados.beneficios
    .map((beneficio) => `<li>${beneficio}</li>`)
    .join("");

  caixaInfo.hidden = false;
  caixaInfo.innerHTML = `
    <div class="info-categoria-grid">
      <div>
        <h3 class="info-categoria-titulo">${dados.titulo}</h3>
        <p class="info-categoria-motivo">${dados.motivo}</p>
      </div>
      <div>
        <p class="info-categoria-beneficios-titulo">Principais benefícios</p>
        <ul class="info-categoria-lista">
          ${itensBeneficio}
        </ul>
      </div>
    </div>
  `;
}

function renderizarVitrineSuprimento(item) {
  if (item.imagem) {
    return `
      <div class="suprimento-vitrine suprimento-vitrine--com-foto">
        <img src="${item.imagem}" alt="${item.nome}" class="suprimento-img" />
        <span class="tag-suprimento">${item.etiqueta}</span>
      </div>
    `;
  }

  return `
    <div class="suprimento-vitrine">
      <span class="tag-suprimento">${item.etiqueta}</span>
      <span class="suprimento-icone-box" aria-hidden="true">
        ${obterSvgSuprimento(item.icone)}
      </span>
    </div>
  `;
}

function renderizarSuprimentos(categoriaSelecionada = "todos") {
  const container = document.getElementById("lista-suprimentos");
  if (!container) {
    return;
  }

  renderizarInfoCategoria(categoriaSelecionada);

  const itensFiltrados =
    categoriaSelecionada === "todos"
      ? SUPRIMENTOS
      : SUPRIMENTOS.filter((item) => item.categoria === categoriaSelecionada);

  container.innerHTML = itensFiltrados
    .map(
      (item) => `
      <article class="card-suprimento">
        ${renderizarVitrineSuprimento(item)}
        <div class="card-suprimento-corpo">
          <h3>${item.nome}</h3>
          <p>${item.descricao}</p>
        </div>
        <div class="card-suprimento-rodape">
          <a
            href="${criarLinkWhatsApp(item.mensagemWhatsApp)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-suprimento-whats"
          >
            Consultar no WhatsApp
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

function configurarFiltrosSuprimentos() {
  const botoesFiltro = document.querySelectorAll(".btn-filtro");
  if (!botoesFiltro.length) {
    return;
  }

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
      botao.classList.add("ativo");

      const categoria = botao.getAttribute("data-categoria");
      renderizarSuprimentos(categoria);
    });
  });
}

function configurarMenuMobile() {
  const botaoMenu = document.getElementById("btn-menu-mobile");
  const menu = document.getElementById("menu-navegacao");

  if (!botaoMenu || !menu) {
    return;
  }

  botaoMenu.addEventListener("click", () => {
    const estaAberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    });
  });
}

function configurarBotaoFlutuanteWhatsApp() {
  const botao = document.getElementById("whats-flutuante");
  if (!botao) {
    return;
  }

  botao.href = criarLinkWhatsApp(
    "Olá! Vim pelo site da R@sec Informática e gostaria de atendimento."
  );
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
  renderizarSuprimentos("todos");
  configurarFiltrosSuprimentos();
  configurarMenuMobile();
  configurarBotaoFlutuanteWhatsApp();
  destacarLinkAtivoAoRolar();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarScript);
} else {
  iniciarScript();
}