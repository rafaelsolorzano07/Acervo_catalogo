// ---------- Dados ----------
const itensPadrao = [
  { id: 1, titulo: "Interestelar", autor: "Christopher Nolan", categoria: "filme", ano: 2014, nota: 10, descricao: "Astronautas atravessam um buraco de minhoca em busca de um novo lar para a humanidade." },
  { id: 2, titulo: "Your Name", autor: "Makoto Shinkai", categoria: "filme", ano: 2016, nota: 10, descricao: "Dois adolescentes que nunca se viram passam a trocar de corpo e tentam descobrir a conexão entre eles." },
  { id: 3, titulo: "Rocky IV", autor: "Sylvester Stallone", categoria: "filme", ano: 1985, nota: 9, descricao: "Rocky Balboa enfrenta o lutador soviético Ivan Drago em um combate que vai além do ringue." },
  { id: 4, titulo: "Homem-Aranha: Um Novo Dia", autor: "Destin Daniel Cretton", categoria: "filme", ano: 2026, nota: 8.5, descricao: "Peter Parker tenta reconstruir a vida em Nova York depois dos eventos de Sem Volta para Casa." },
  { id: 5, titulo: "Código: Vingança (Mutiny)", autor: "Jean-François Richet", categoria: "filme", ano: 2026, nota: 8, descricao: "Incriminado pelo assassinato do chefe bilionário, o ex-comando Cole Reed embarca em um cargueiro para se vingar." },
  { id: 6, titulo: "O Agente Secreto", autor: "Kleber Mendonça Filho", categoria: "filme", ano: 2025, nota: 7.5, descricao: "Em 1977, durante a ditadura militar, um homem chega a Recife tentando escapar de um passado perigoso." },
  { id: 7, titulo: "Obsessão", autor: "Curry Barker", categoria: "filme", ano: 2026, nota: 9, descricao: "Um jovem apaixonado faz um desejo mágico e o amor se transforma em um pesadelo de possessividade." },
  { id: 8, titulo: "Rick and Morty", autor: "Justin Roiland e Dan Harmon", categoria: "serie", ano: 2013, nota: 8.5, descricao: "Um cientista genial e seu neto vivem aventuras caóticas por universos e dimensões." },
  { id: 9, titulo: "O Mentalista", autor: "Bruno Heller", categoria: "serie", ano: 2008, nota: 9.5, descricao: "Patrick Jane usa sua aguçada percepção das pessoas para ajudar a polícia a resolver crimes." },
  { id: 10, titulo: "The Chosen", autor: "Dallas Jenkins", categoria: "serie", ano: 2017, nota: 10, descricao: "Série sobre a vida de Jesus Cristo, vista pelos olhos das pessoas que o seguiram." },
  { id: 11, titulo: "Parede de Gelo", autor: "Studio KAI", categoria: "serie", ano: 2026, nota: 9, descricao: "Anime sobre Koyuki, uma estudante reservada que mantém distância de todos ao seu redor. Baseado no mangá de Kōcha Agasawa." },
  { id: 12, titulo: "Breaking Bad", autor: "Vince Gilligan", categoria: "serie", ano: 2008, nota: 9, descricao: "Um professor de química com câncer passa a produzir drogas para garantir o futuro da família." },
  { id: 13, titulo: "Sword Art Online", autor: "A-1 Pictures", categoria: "serie", ano: 2012, nota: 9.5, descricao: "Jogadores ficam presos em um RPG online de realidade virtual, onde morrer no jogo significa morrer de verdade." },
  { id: 14, titulo: "Dexter", autor: "James Manos Jr.", categoria: "serie", ano: 2006, nota: 9, descricao: "Um perito forense de Miami esconde uma vida dupla como assassino que só persegue criminosos." },
  { id: 15, titulo: "Dream League Soccer", autor: "First Touch Games", categoria: "jogo", ano: 2016, nota: 9.5, descricao: "Jogo de futebol para celular em que você monta e evolui o seu próprio time." },
  { id: 16, titulo: "EA SPORTS FC 27", autor: "EA Sports", categoria: "jogo", ano: 2026, nota: 10, descricao: "Edição 2026 da série de futebol da EA, com o modo de mundo aberto The Grounds." },
  { id: 17, titulo: "osu!", autor: "Dean Herbert (peppy)", categoria: "jogo", ano: 2007, nota: 10, descricao: "Jogo de ritmo em que você clica nos círculos no tempo da música." },
  { id: 18, titulo: "Counter-Strike 2", autor: "Valve", categoria: "jogo", ano: 2023, nota: 9, descricao: "Shooter tático em equipes, com rodadas de terroristas contra antiterroristas." },
  { id: 19, titulo: "Fortnite", autor: "Epic Games", categoria: "jogo", ano: 2017, nota: 8.5, descricao: "Battle royale em que 100 jogadores lutam e constroem estruturas até restar um." },
  { id: 20, titulo: "eFootball", autor: "Konami", categoria: "jogo", ano: 2021, nota: 9.5, descricao: "Simulador de futebol gratuito da Konami, sucessor da série Pro Evolution Soccer." },
  { id: 21, titulo: "EA SPORTS FC Mobile", autor: "EA Sports", categoria: "jogo", ano: 2023, nota: 9.5, descricao: "Versão para celular da série de futebol da EA, com modo de montar o time dos sonhos." },
  { id: 22, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", categoria: "livro", ano: 1943, nota: 9, descricao: "Um piloto perdido no deserto conhece um pequeno príncipe que viaja de planeta em planeta." },
  { id: 23, titulo: "Dom Casmurro", autor: "Machado de Assis", categoria: "livro", ano: 1899, nota: 8.5, descricao: "Bentinho narra sua vida e a dúvida que o consome: Capitu o traiu ou não?" },
  { id: 24, titulo: "1984", autor: "George Orwell", categoria: "livro", ano: 1949, nota: 9, descricao: "Em uma sociedade vigiada pelo Grande Irmão, Winston tenta preservar o pensamento livre." },
  { id: 25, titulo: "O Hobbit", autor: "J. R. R. Tolkien", categoria: "livro", ano: 1937, nota: 9, descricao: "Bilbo Bolseiro é arrastado para uma jornada com anões atrás de um tesouro guardado por um dragão." },
  { id: 26, titulo: "Um Estudo em Vermelho", autor: "Arthur Conan Doyle", categoria: "livro", ano: 1887, nota: 8.5, descricao: "Primeiro caso de Sherlock Holmes e Dr. Watson, um mistério de assassinato em Londres." },
  { id: 27, titulo: "Hábitos Atômicos", autor: "James Clear", categoria: "livro", ano: 2018, nota: 8.5, descricao: "Como pequenas mudanças diárias geram grandes resultados ao longo do tempo." },
  { id: 28, titulo: "O Guia do Mochileiro das Galáxias", autor: "Douglas Adams", categoria: "livro", ano: 1979, nota: 8.5, descricao: "Arthur Dent escapa da destruição da Terra e viaja pelo espaço em uma aventura de humor absurdo." }
];

// ---------- Armazenamento (localStorage) ----------
const CHAVE = "meuAcervo.itens.v1";

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (Array.isArray(salvo) && salvo.length > 0) return salvo;
  } catch (erro) {
    console.warn("Não foi possível ler os dados salvos.", erro);
  }
  return structuredClone(itensPadrao);
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(itens));
  } catch (erro) {
    console.warn("Não foi possível salvar os dados.", erro);
  }
}

let itens = carregar();

const NOMES = { filme: "Filme", serie: "Série", jogo: "Jogo", livro: "Livro" };

// ---------- Elementos ----------
const container = document.getElementById("cards");
const campoBusca = document.getElementById("busca");
const filtros = document.getElementById("filtros");
const seletorOrdem = document.getElementById("ordem");
const contador = document.getElementById("contador");
const vazio = document.getElementById("vazio");
const carrosselItens = document.getElementById("carrossel-itens");
const form = document.getElementById("form-item");
const modalEl = document.getElementById("modal-detalhes");
const modal = new bootstrap.Modal(modalEl);

// ---------- Aviso (toast) ----------
const avisoEl = document.getElementById("aviso");
const aviso = new bootstrap.Toast(avisoEl, { delay: 2500 });

function mostrarAviso(texto, tipo = "sucesso") {
  document.getElementById("aviso-texto").textContent = texto;
  avisoEl.classList.remove("aviso-sucesso", "aviso-remocao");
  avisoEl.classList.add(tipo === "sucesso" ? "aviso-sucesso" : "aviso-remocao");
  aviso.show();
}

let categoriaAtual = "todos";
let itemAberto = null;

// ---------- Segurança: evita injetar HTML digitado pelo usuário ----------
function esc(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

// Converte a nota de 0 a 10 em 5 estrelas
function estrelas(nota) {
  const cheias = Math.round(nota / 2);
  return "★".repeat(cheias) + "☆".repeat(5 - cheias);
}

// Capa do item: usa o campo "imagem" (link) ou o arquivo img/<id>.jpg
function capa(item, extra = "") {
  const origem = item.imagem || (item.id < 100000 ? `img/${item.id}.jpg` : "");
  if (!origem) return "";
    return `<div class="capa ${extra}"><img class="capa-fundo" src="${esc(origem)}" alt="" aria-hidden="true"><img class="capa-img" src="${esc(origem)}" alt="Capa de ${esc(item.titulo)}" loading="lazy" onerror="this.parentElement.remove()"></div>`;
}

// ---------- Render do catálogo ----------
function filtrar() {
  const termo = campoBusca.value.trim().toLowerCase();
  return itens.filter(i => {
    const categoriaOk = categoriaAtual === "todos" || i.categoria === categoriaAtual;
    const buscaOk = i.titulo.toLowerCase().includes(termo) || i.autor.toLowerCase().includes(termo);
    return categoriaOk && buscaOk;
  });
}

// Mostra a quantidade de itens em cada botão de filtro
const ROTULOS = { todos: "Todos", filme: "Filmes", serie: "Séries", jogo: "Jogos", livro: "Livros" };

function atualizarContadores() {
  const termo = campoBusca.value.trim().toLowerCase();
  const encontrados = itens.filter(i =>
    i.titulo.toLowerCase().includes(termo) || i.autor.toLowerCase().includes(termo)
  );
  filtros.querySelectorAll("button[data-categoria]").forEach(botao => {
    const cat = botao.dataset.categoria;
    const qtd = cat === "todos" ? encontrados.length : encontrados.filter(i => i.categoria === cat).length;
    botao.textContent = `${ROTULOS[cat]} (${qtd})`;
  });
}

function ordenar(lista) {
  const criterios = {
    "nota-desc": (a, b) => b.nota - a.nota,
    "nota-asc": (a, b) => a.nota - b.nota,
    "ano-desc": (a, b) => b.ano - a.ano,
    "ano-asc": (a, b) => a.ano - b.ano,
    "titulo": (a, b) => a.titulo.localeCompare(b.titulo, "pt-BR")
  };
  const criterio = criterios[seletorOrdem.value];
  return criterio ? lista.sort(criterio) : lista;
}

function renderizar() {
  const lista = ordenar(filtrar());
    atualizarContadores();
  container.innerHTML = lista.map(i => `
    <div class="col-12 col-sm-6 col-lg-4">
      <article class="card card-item h-100 ${i.categoria}" data-id="${i.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${esc(i.titulo)}">
      ${capa(i)}
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-cat">${NOMES[i.categoria]}</span>
            <span class="nota">${estrelas(i.nota)} ${Number(i.nota).toFixed(1)}</span>
          </div>
          <h3 class="card-title h5">${esc(i.titulo)}</h3>
          <p class="autor mb-2">${esc(i.autor)} · ${i.ano}</p>
          <p class="card-text">${esc(i.descricao)}</p>
        </div>
      </article>
    </div>`).join("");

  contador.textContent = `${lista.length} ${lista.length === 1 ? "item encontrado" : "itens encontrados"}`;
  vazio.classList.toggle("d-none", lista.length > 0);
}

// ---------- Carrossel: os 3 itens com maior nota ----------
function renderizarCarrossel() {
  const top = [...itens].sort((a, b) => b.nota - a.nota).slice(0, 3);
  carrosselItens.innerHTML = top.map((i, idx) => `
    <div class="carousel-item ${idx === 0 ? "active" : ""}">
      <div class="slide-destaque ${i.categoria}">
        ${capa(i, "capa-slide")}
        <div class="slide-texto">
          <span class="text-muted">${NOMES[i.categoria]} · ${i.ano}</span>
          <h3>${esc(i.titulo)}</h3>
          <p>${esc(i.descricao)}</p>
          <span class="nota" style="color: var(--destaque); font-weight: 700;">${estrelas(i.nota)} ${Number(i.nota).toFixed(1)}</span>
        </div>
      </div>
    </div>`).join("");
}

// ---------- Modal ----------
function abrirDetalhes(id) {
  const item = itens.find(i => i.id === id);
  if (!item) return;
  itemAberto = item;
  document.getElementById("modal-titulo").textContent = item.titulo;
  document.getElementById("modal-corpo").innerHTML = `
  ${capa(item, "capa-modal")}
    <p><span class="badge badge-cat ${item.categoria}">${NOMES[item.categoria]}</span></p>
    <p class="mb-1"><strong>Autor/Diretor/Estúdio:</strong> ${esc(item.autor)}</p>
    <p class="mb-1"><strong>Ano:</strong> ${item.ano}</p>
    <p class="mb-3"><strong>Nota:</strong> ${estrelas(item.nota)} ${Number(item.nota).toFixed(1)}</p>
    <p>${esc(item.descricao)}</p>`;
  modal.show();
}

container.addEventListener("click", e => {
  const card = e.target.closest(".card-item");
  if (card) abrirDetalhes(Number(card.dataset.id));
});

container.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".card-item");
    if (card) { e.preventDefault(); abrirDetalhes(Number(card.dataset.id)); }
  }
});

document.getElementById("btn-remover").addEventListener("click", () => {
  if (!itemAberto) return;
  itens = itens.filter(i => i.id !== itemAberto.id);
  salvar();
  modal.hide();
  atualizarTudo();
  mostrarAviso("Item removido!", "remocao");
});

// ---------- Busca e filtros ----------
campoBusca.addEventListener("input", renderizar);
seletorOrdem.addEventListener("change", renderizar);

filtros.addEventListener("click", e => {
  const botao = e.target.closest("button[data-categoria]");
  if (!botao) return;
  filtros.querySelectorAll(".btn-filtro").forEach(b => b.classList.remove("active"));
  botao.classList.add("active");
  categoriaAtual = botao.dataset.categoria;
  renderizar();
});

// ---------- Formulário com validação ----------
form.addEventListener("submit", e => {
  e.preventDefault();
  form.classList.add("was-validated");
  if (!form.checkValidity()) return;

  const novo = {
    id: Date.now(),
    titulo: document.getElementById("titulo").value.trim(),
    autor: document.getElementById("autor").value.trim(),
    categoria: document.getElementById("categoria").value,
    ano: Number(document.getElementById("ano").value),
    nota: Number(document.getElementById("nota").value),
    descricao: document.getElementById("descricao").value.trim(),
    imagem: document.getElementById("imagem").value.trim()
  };
  itens.unshift(novo);
  salvar();
  form.reset();
  form.classList.remove("was-validated");
  atualizarTudo();
  mostrarAviso("Item adicionado!");
  document.getElementById("catalogo").scrollIntoView();
});

// ---------- Restaurar catálogo original ----------
document.getElementById("btn-restaurar").addEventListener("click", () => {
  if (!confirm("Isso apaga os itens adicionados e volta ao catálogo original. Continuar?")) return;
  itens = structuredClone(itensPadrao);
  salvar();
  atualizarTudo();
  mostrarAviso("Catálogo original restaurado!");
});

// ---------- Início ----------
function atualizarTudo() {
  renderizar();
  renderizarCarrossel();
}
atualizarTudo();
