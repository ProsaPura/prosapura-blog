/* ==========================================================================
   CONFIGURAÇÃO DAS ABAS E MAPEAMENTO PLURAL (FILTRO) <-> SINGULAR (ETIQUETA)
   ========================================================================== */

const CONFIG_CATEGORIAS = {
  "Resenha": {
    tituloPlural: "Resenhas",
    descricao: "Todas as nossas resenhas completas, análises críticas e impressões sobre as últimas leituras.",
    icone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    filtros: [
      { plural: "Nacionais", singular: "Nacional" },
      { plural: "Estrangeiros", singular: "Estrangeiro" },
      { plural: "Thrillers & Suspenses", singular: "Thriller & Suspense" },
      { plural: "Sci-Fis & Fantasias", singular: "Sci-Fi & Fantasia" },
      { plural: "Romances", singular: "Romance" },
      { plural: "Ficções Contemporâneas", singular: "Ficção Contemporânea" },
      { plural: "Não Ficções", singular: "Não Ficção" },
      { plural: "Quadrinhos & Mangás", singular: "Quadrinho & Mangá" }
    ]
  },
  "Indicação": {
    tituloPlural: "Indicações",
    descricao: "Listas temáticas, achados literários e recomendações escolhidas a dedo para sua próxima leitura.",
    icone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    filtros: [
      { plural: "Nacionais", singular: "Nacional" },
      { plural: "Estrangeiros", singular: "Estrangeiro" },
      { plural: "Thrillers & Suspenses", singular: "Thriller & Suspense" },
      { plural: "Sci-Fis & Fantasias", singular: "Sci-Fi & Fantasia" },
      { plural: "Romances", singular: "Romance" },
      { plural: "Ficções Contemporâneas", singular: "Ficção Contemporânea" },
      { plural: "Não Ficções", singular: "Não Ficção" },
      { plural: "Quadrinhos & Mangás", singular: "Quadrinho & Mangá" }
    ]
  },
  "Recebidos": {
    tituloPlural: "Recebidos & Parcerias",
    descricao: "Caixas literárias, cortesias de autores nacionais, lançamentos e parcerias editoriais.",
    icone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>`,
    filtros: [
      { plural: "Parcerias Editoriais", singular: "Parceria Editorial" },
      { plural: "Autores Nacionais", singular: "Autor Nacional" },
      { plural: "Lançamentos", singular: "Lançamento" }
    ]
  },
  "Filmes e Séries": {
    tituloPlural: "Filmes e Séries",
    descricao: "Adaptações literárias, críticas e lançamentos que conectam as páginas às telas.",
    icone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>`,
    filtros: [
      { plural: "Adaptações Literárias", singular: "Adaptação Literária" },
      { plural: "Críticas & Opiniões", singular: "Crítica & Opinião" },
      { plural: "Lançamentos", singular: "Lançamento" }
    ]
  },
  "Clube do Livro": {
    tituloPlural: "Clube do Livro",
    descricao: "Leituras coletivas, cronogramas e debates literários da nossa comunidade.",
    icone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
    filtros: [] // Sem subcategorias por enquanto
  }
};

/* ==========================================================================
   ESTADO DA APLICAÇÃO
   ========================================================================== */
let estado = {
  viewAtual: "home",
  viewAnterior: "home",
  categoriaAtiva: "Resenha",
  filtroSingularAtivo: "TODOS",
  ordenacao: "recentes",
  limiteHome: 6
};

/* ==========================================================================
   RENDERIZAÇÃO DE CARDS (ETIQUETAS NO SINGULAR)
   ========================================================================== */
function criarCardPostHTML(post) {
  const tagsCategorias = post.categorias
    .map(cat => `<span class="post-tag tag-cat">${cat}</span>`)
    .join("");

  const tagsEtiquetas = post.etiquetas
    .map(tag => `<span class="post-tag">${tag}</span>`)
    .join("");

  const ctaTexto = post.categorias.includes("Resenha")
    ? "LER RESENHA →"
    : post.categorias.includes("Recebidos")
    ? "VER POST →"
    : "LER MAIS →";

  return `
    <article class="post-card" onclick="abrirPost(${post.id})">
      <div class="post-card-img-wrap">
        <img src="${post.imagem}" alt="${post.titulo}" loading="lazy" />
      </div>
      <div class="post-card-body">
        <div class="post-tags-row">
          ${tagsCategorias}
          ${tagsEtiquetas}
        </div>
        <h3 class="post-card-title">${post.titulo}</h3>
        <p class="post-card-excerpt">${post.resumo}</p>
        <span class="post-card-cta">${ctaTexto}</span>
      </div>
    </article>
  `;
}

function ordenarPosts(lista, ordem) {
  return [...lista].sort((a, b) => {
    if (ordem === "antigos") {
      return a.dataISO.localeCompare(b.dataISO);
    }
    return b.dataISO.localeCompare(a.dataISO);
  });
}

/* ==========================================================================
   HOME
   ========================================================================== */
function renderizarHome() {
  const grid = document.getElementById("homePostsGrid");
  const loadMoreWrap = document.getElementById("homeLoadMoreWrap");
  const ordenados = ordenarPosts(POSTS_PROSAPURA, "recentes");
  const visiveis = ordenados.slice(0, estado.limiteHome);

  grid.innerHTML = visiveis.map(criarCardPostHTML).join("");
  loadMoreWrap.style.display = ordenados.length > estado.limiteHome ? "block" : "none";
}

/* ==========================================================================
   ABAS DE CATEGORIA E FILTROS NO PLURAL
   ========================================================================== */
function renderizarAbaCategoria() {
  const config = CONFIG_CATEGORIAS[estado.categoriaAtiva];
  if (!config) return;

  document.getElementById("catBreadcrumb").textContent = estado.categoriaAtiva;
  document.getElementById("catHeaderIcon").innerHTML = config.icone;
  document.getElementById("catHeaderTitle").textContent = config.tituloPlural;
  document.getElementById("catHeaderDesc").textContent = config.descricao;

  const pillsContainer = document.getElementById("categoryFilterPills");
  if (config.filtros.length > 0) {
    pillsContainer.style.display = "flex";
    const botaoTodos = `
      <button
        class="filter-pill-btn ${estado.filtroSingularAtivo === "TODOS" ? "active" : ""}"
        onclick="selecionarFiltroAba('TODOS')"
      >
        Todos
      </button>
    `;

    const botoesFiltros = config.filtros
      .map(
        f => `
        <button
          class="filter-pill-btn ${estado.filtroSingularAtivo === f.singular ? "active" : ""}"
          onclick="selecionarFiltroAba('${f.singular}')"
        >
          ${f.plural}
        </button>
      `
      )
      .join("");

    pillsContainer.innerHTML = botaoTodos + botoesFiltros;
  } else {
    pillsContainer.style.display = "none";
    pillsContainer.innerHTML = "";
  }

  let filtrados = POSTS_PROSAPURA.filter(post =>
    post.categorias.includes(estado.categoriaAtiva)
  );

  if (estado.filtroSingularAtivo !== "TODOS") {
    filtrados = filtrados.filter(post =>
      post.etiquetas.includes(estado.filtroSingularAtivo)
    );
  }

  filtrados = ordenarPosts(filtrados, estado.ordenacao);

  const grid = document.getElementById("categoryPostsGrid");
  const emptyState = document.getElementById("categoryEmptyState");

  if (filtrados.length === 0) {
    grid.innerHTML = "";
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
    grid.innerHTML = filtrados.map(criarCardPostHTML).join("");
  }
}

function selecionarFiltroAba(etiquetaSingular) {
  estado.filtroSingularAtivo = etiquetaSingular;
  renderizarAbaCategoria();
}

function resetarFiltroAba() {
  estado.filtroSingularAtivo = "TODOS";
  renderizarAbaCategoria();
}

/* ==========================================================================
   NAVEGAÇÃO ENTRE VIEWS E LEITURA DE POST
   ========================================================================== */
function navegarPara(view, categoria = null) {
  if (estado.viewAtual !== "post") {
    estado.viewAnterior = estado.viewAtual;
  }
  estado.viewAtual = view;

  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));

  // Fecha menu mobile se estiver aberto
  document.getElementById("mainNav").classList.remove("open");

  if (view === "home") {
    document.getElementById("viewHome").classList.add("active");
    document.querySelector('.nav-link[data-view="home"]').classList.add("active");
    renderizarHome();
  } else if (view === "categoria" && categoria) {
    estado.categoriaAtiva = categoria;
    estado.filtroSingularAtivo = "TODOS";
    document.getElementById("viewCategoria").classList.add("active");
    const linkAtivo = document.querySelector(`.nav-link[data-cat="${categoria}"]`);
    if (linkAtivo) linkAtivo.classList.add("active");
    renderizarAbaCategoria();
  } else if (view === "sobre") {
    document.getElementById("viewSobre").classList.add("active");
    document.querySelector('.nav-link[data-view="sobre"]').classList.add("active");
  } else if (view === "busca") {
    document.getElementById("viewBusca").classList.add("active");
  } else if (view === "post") {
    document.getElementById("viewPost").classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirPost(id) {
  const post = POSTS_PROSAPURA.find(p => p.id === id);
  if (!post) return;

  const tagsHTML = [
    ...post.categorias.map(c => `<span class="post-tag tag-cat">${c}</span>`),
    ...post.etiquetas.map(t => `<span class="post-tag">${t}</span>`)
  ].join("");

  document.getElementById("singlePostTags").innerHTML = tagsHTML;
  document.getElementById("singlePostTitle").textContent = post.titulo;
  document.getElementById("singlePostMeta").textContent = `Publicado em ${post.dataTexto} • Por ProsaPura`;

  const imgEl = document.getElementById("singlePostImage");
  imgEl.src = post.imagem;
  imgEl.alt = post.titulo;

  document.getElementById("singlePostContent").innerHTML = post.conteudo;

  navegarPara("post");
}

/* ==========================================================================
   BUSCA E EVENTOS INICIAIS
   ========================================================================== */
function executarBusca(termo) {
  const limpo = termo.trim().toLowerCase();
  if (!limpo) {
    navegarPara("home");
    return;
  }

  const resultados = POSTS_PROSAPURA.filter(post => {
    const textoCompleto = [
      post.titulo,
      post.resumo,
      post.conteudo,
      ...post.categorias,
      ...post.etiquetas
    ]
      .join(" ")
      .toLowerCase();

    return textoCompleto.includes(limpo);
  });

  document.getElementById("searchResultTitle").textContent = `Busca por "${termo}"`;
  document.getElementById("searchResultCount").textContent =
    resultados.length === 1
      ? "1 publicação encontrada."
      : `${resultados.length} publicações encontradas.`;

  const grid = document.getElementById("searchPostsGrid");
  grid.innerHTML =
    resultados.length > 0
      ? resultados.map(criarCardPostHTML).join("")
      : `<p style="grid-column: 1/-1; text-align: center; color: var(--brown-muted);">Nenhuma publicação encontrada com esse termo.</p>`;

  navegarPara("busca");
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarHome();

  // Links do menu superior
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const view = link.dataset.view;
      const cat = link.dataset.cat || null;
      navegarPara(view, cat);
    });
  });

  // Menu mobile
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  // Barra de busca
  const searchWrapper = document.querySelector(".search-wrapper");
  const searchInput = document.getElementById("searchInput");
  document.getElementById("searchToggle").addEventListener("click", () => {
    searchWrapper.classList.toggle("open");
    if (searchWrapper.classList.contains("open")) {
      searchInput.focus();
    }
  });

  searchInput.addEventListener("input", e => {
    executarBusca(e.target.value);
  });

  // Ordenação nas abas
  document.getElementById("sortSelect").addEventListener("change", e => {
    estado.ordenacao = e.target.value;
    renderizarAbaCategoria();
  });

  // Carregar mais na Home
  document.getElementById("homeLoadMoreBtn").addEventListener("click", () => {
    estado.limiteHome += 6;
    renderizarHome();
  });

  // Voltar da leitura de post
  document.getElementById("backFromPostBtn").addEventListener("click", () => {
    if (estado.viewAnterior === "categoria") {
      navegarPara("categoria", estado.categoriaAtiva);
    } else {
      navegarPara("home");
    }
  });

  // Newsletter
  document.getElementById("newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value;
    document.getElementById("newsletterFeedback").textContent =
      `Obrigada por se inscrever, ${email}! Em breve nossas cartas literárias chegam por aí. ♡`;
    e.target.reset();
  });
});
