const API = "http://localhost:3000/api";

function mudarConteudo(event, secao) {
  document.querySelectorAll(".sidebar button").forEach((btn) => btn.classList.remove("ativo"));
  event.target.classList.add("ativo");
  const conteudo = document.getElementById("conteudo");
  conteudo.classList.remove("formacoes-layout");
  conteudo.classList.add("animar");
  setTimeout(async () => {
    if (secao === "apresentacao") {
      conteudo.innerHTML = `<h2>Apresentação</h2><p>👋 Olá! Sou <strong>Lucas da Silva Alves</strong>, Desenvolvedor Full Stack 💻 com experiência em desenvolvimento <strong>Android 📱</strong>, sistemas e tecnologias como <strong>Java ☕</strong>, <strong>Python 🐍</strong>, <strong>HTML 🌐</strong>, <strong>CSS 🎨</strong> e <strong>JavaScript ⚡</strong>, entre outras.<br><br>🚀 Busco criar soluções eficientes e inovadoras, aprendendo constantemente e entregando projetos de qualidade.<br><br>🌍 Falo <strong>Português 🇧🇷</strong> e <strong>Inglês 🇺🇸</strong> fluentemente e estou sempre aberto a novos desafios e oportunidades na área de tecnologia.</p>`;
    }
    if (secao === "formacao") {
      conteudo.classList.add("formacoes-layout");
      conteudo.innerHTML = `<div class="card-formacoes"><div class="formacoes"><h2><i class="fas fa-graduation-cap"></i> Formações</h2><div id="listaFormacoes"><p>Carregando...</p></div></div><div class="linguagens"><h2><i class="fas fa-language"></i> Línguas</h2><h4>Fluente</h4><p>Português<br>Inglês</p><h4>Intermediário</h4><p>Espanhol</p><h4>Básico</h4><p>Alemão<br>Japonês</p></div></div>`;
      await carregarFormacoes();
    }
    if (secao === "cursos") {
      conteudo.innerHTML = `<h2>Cursos e Certificações</h2><h3>*Clique em um certificado para visualizar em outra aba*</h3><div class="container-certificado" id="listaCursos"><p>Carregando...</p></div>`;
      await carregarCursos();
    }
    if (secao === "projetos") {
      conteudo.innerHTML = `<h2>Projetos Desenvolvidos</h2><div class="projetos-container" id="listaProjetos"><p>Carregando...</p></div>`;
      await carregarProjetos();
    }
    if (secao === "competencias") {
      conteudo.innerHTML = `<h2>Competências</h2><div id="listaCompetencias"><p>Carregando...</p></div>`;
      await carregarCompetencias();
    }
    if (secao === "links") {
      conteudo.innerHTML = `<h2><i class="fa-solid fa-link"></i> Links Profissionais</h2><div class="links-container" id="listaLinks"><p>Carregando...</p></div>`;
      await carregarLinks();
    }
    conteudo.classList.remove("animar");
  }, 150);
}

async function carregarFormacoes() {
  try {
    const json = await fetch(`${API}/formacoes`).then(r => r.json());
    const container = document.getElementById("listaFormacoes");
    if (!container) return;
    if (!json.data.length) { container.innerHTML = "<p>Nenhuma formação cadastrada.</p>"; return; }
    container.innerHTML = json.data.map(f => `<h4>${f.instituicao} - ${f.nivel}</h4><p>${f.curso} | ${f.inicio} - ${f.atual ? "Atual" : f.fim}</p>`).join("");
  } catch { document.getElementById("listaFormacoes").innerHTML = `<p style="color:#f87171">Erro ao carregar formações.</p>`; }
}

async function carregarCursos() {
  try {
    const json = await fetch(`${API}/cursos`).then(r => r.json());
    const container = document.getElementById("listaCursos");
    if (!container) return;
    if (!json.data.length) { container.innerHTML = "<p>Nenhum curso cadastrado.</p>"; return; }
    container.innerHTML = json.data.map(c => `<div class="item-certificado"><img src="${c.imagem}" class="img-certificado" onclick="abrirImagem('${c.imagem}')" alt="${c.nome}"><p style="text-align:center;font-size:13px;margin-top:5px;">${c.nome}${c.cargaHoraria ? ` — ${c.cargaHoraria}h` : ""}${c.ano ? ` (${c.ano})` : ""}</p></div>`).join("");
  } catch { document.getElementById("listaCursos").innerHTML = `<p style="color:#f87171">Erro ao carregar cursos.</p>`; }
}

async function carregarProjetos() {
  try {
    const json = await fetch(`${API}/projetos`).then(r => r.json());
    const container = document.getElementById("listaProjetos");
    if (!container) return;
    if (!json.data.length) { container.innerHTML = "<p>Nenhum projeto cadastrado.</p>"; return; }
    container.innerHTML = json.data.map(p => `<div class="projeto-card"><img src="${p.imagem}" alt="${p.nome}"><h3>${p.nome}</h3><p>${p.descricao}</p>${p.tecnologias ? `<p class="tecnologias-badge">${p.tecnologias}</p>` : ""}${p.link ? `<button class="btn-projeto" onclick="window.open('${p.link}','_blank')"><i class="fa-brands fa-github"></i> Ver Repositório</button>` : ""}</div>`).join("");
  } catch { document.getElementById("listaProjetos").innerHTML = `<p style="color:#f87171">Erro ao carregar projetos.</p>`; }
}

async function carregarCompetencias() {
  try {
    const json = await fetch(`${API}/competencias`).then(r => r.json());
    const container = document.getElementById("listaCompetencias");
    if (!container) return;
    const { frontend, backend, devops, mobile, interpessoais } = json.data;

    const renderCat = (titulo, itens) => `
      <div class="tech-categorias">
        <h3>${titulo}</h3>
        <div class="tech-wrapper">
          ${itens.map(i => `<img src="${i.imagem}" title="${i.nome}" alt="${i.nome}"/>`).join("")}
        </div>
      </div>`;

    container.innerHTML = `
      <div class="card-tecnologias">
        ${renderCat("Front-end", frontend)}
        ${renderCat("Back-end", backend)}
        ${renderCat("Nuvem & DevOps", devops)}
        ${renderCat("Mobile", mobile)}
        <div class="tech-categorias">
          <h3>🤝 Soft Skills</h3>
          <div class="soft-skills-list">
            ${interpessoais.map(s => `<span class="soft-badge">${s}</span>`).join("")}
          </div>
        </div>
      </div>`;
  } catch { document.getElementById("listaCompetencias").innerHTML = `<p style="color:#f87171">Erro ao carregar competências.</p>`; }
}

async function carregarLinks() {
  try {
    const json = await fetch(`${API}/links`).then(r => r.json());
    const container = document.getElementById("listaLinks");
    if (!container) return;
    if (!json.data.length) { container.innerHTML = "<p>Nenhum link cadastrado.</p>"; return; }
    container.innerHTML = json.data.map(l => `<a href="${l.url}" target="_blank" class="link-card"><i class="${l.icone} fa-2x"></i><div><h3>${l.nome}</h3><p>${l.descricao}</p></div></a>`).join("");
  } catch { document.getElementById("listaLinks").innerHTML = `<p style="color:#f87171">Erro ao carregar links.</p>`; }
}

function abrirImagem(caminho) { window.open(caminho, "_blank"); }

function acessarAdmin() {
  const senha = prompt("Digite a senha de administrador:");
  if (senha === "admin123") { window.location.href = "/admin"; }
  else if (senha !== null) { alert("Senha incorreta!"); }
}