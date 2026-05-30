const API = "http://localhost:3000/api";

function mostrarMsg(id, texto, erro = false) {
  const el = document.getElementById(id);
  el.innerHTML = `<div class="msg ${erro ? "erro" : "ok"}">${texto}</div>`;
  setTimeout(() => (el.innerHTML = ""), 3000);
}

async function adicionarFormacao() {
  const body = {
    instituicao: document.getElementById("instituicao").value,
    nivel: document.getElementById("nivel").value,
    curso: document.getElementById("curso").value,
    inicio: document.getElementById("inicio").value,
    fim: document.getElementById("fim").value,
    atual: document.getElementById("atual").checked,
  };
  if (!body.instituicao || !body.nivel || !body.curso || !body.inicio)
    return mostrarMsg("msgFormacao", "Preencha todos os campos obrigatórios!", true);
  try {
    const json = await fetch(`${API}/formacoes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(r => r.json());
    if (json.success) { mostrarMsg("msgFormacao", `✅ ${json.message}`); ["instituicao","nivel","curso","inicio","fim"].forEach(id => document.getElementById(id).value = ""); document.getElementById("atual").checked = false; }
    else mostrarMsg("msgFormacao", `❌ ${json.message}`, true);
  } catch { mostrarMsg("msgFormacao", "❌ Erro de conexão com o servidor.", true); }
}

async function adicionarCurso() {
  const nome = document.getElementById("nomeCurso").value;
  if (!nome) return mostrarMsg("msgCurso", "Nome é obrigatório!", true);
  const formData = new FormData();
  formData.append("nome", nome);
  formData.append("cargaHoraria", document.getElementById("cargaHoraria").value);
  formData.append("ano", document.getElementById("anoCurso").value);
  const file = document.getElementById("imagemCurso").files[0];
  if (file) formData.append("imagem", file);
  try {
    const json = await fetch(`${API}/cursos`, { method: "POST", body: formData }).then(r => r.json());
    if (json.success) { mostrarMsg("msgCurso", `✅ ${json.message}`); ["nomeCurso","cargaHoraria","anoCurso"].forEach(id => document.getElementById(id).value = ""); document.getElementById("imagemCurso").value = ""; }
    else mostrarMsg("msgCurso", `❌ ${json.message}`, true);
  } catch { mostrarMsg("msgCurso", "❌ Erro de conexão com o servidor.", true); }
}

async function adicionarProjeto() {
  const nome = document.getElementById("nomeProjeto").value;
  const descricao = document.getElementById("descricaoProjeto").value;
  if (!nome || !descricao) return mostrarMsg("msgProjeto", "Nome e descrição são obrigatórios!", true);
  const formData = new FormData();
  formData.append("nome", nome);
  formData.append("descricao", descricao);
  formData.append("tecnologias", document.getElementById("tecnologiasProjeto").value);
  formData.append("link", document.getElementById("linkProjeto").value);
  const file = document.getElementById("imagemProjeto").files[0];
  if (file) formData.append("imagem", file);
  try {
    const json = await fetch(`${API}/projetos`, { method: "POST", body: formData }).then(r => r.json());
    if (json.success) { mostrarMsg("msgProjeto", `✅ ${json.message}`); ["nomeProjeto","descricaoProjeto","tecnologiasProjeto","linkProjeto"].forEach(id => document.getElementById(id).value = ""); document.getElementById("imagemProjeto").value = ""; }
    else mostrarMsg("msgProjeto", `❌ ${json.message}`, true);
  } catch { mostrarMsg("msgProjeto", "❌ Erro de conexão com o servidor.", true); }
}

function alternarCamposCompetencia() {
  const tipo = document.getElementById("tipoCompetencia").value;
  const eTecnico = tipo !== "interpessoais";
  document.getElementById("campoImagem").style.display = eTecnico ? "flex" : "none";
  document.getElementById("campoNome").style.display = eTecnico ? "none" : "flex";
}

async function adicionarCompetencia() {
  const tipo = document.getElementById("tipoCompetencia").value;
  const formData = new FormData();
  formData.append("tipo", tipo);
  if (tipo === "interpessoais") {
    const nome = document.getElementById("nomeCompetencia").value;
    if (!nome) return mostrarMsg("msgCompetencia", "Nome é obrigatório!", true);
    formData.append("nome", nome);
  } else {
    const file = document.getElementById("imagemCompetencia").files[0];
    if (!file) return mostrarMsg("msgCompetencia", "Selecione uma imagem!", true);
    formData.append("imagem", file);
  }
  try {
    const json = await fetch(`${API}/competencias`, { method: "POST", body: formData }).then(r => r.json());
    if (json.success) {
      mostrarMsg("msgCompetencia", `✅ ${json.message}`);
      document.getElementById("nomeCompetencia").value = "";
      document.getElementById("imagemCompetencia").value = "";
    } else mostrarMsg("msgCompetencia", `❌ ${json.message}`, true);
  } catch { mostrarMsg("msgCompetencia", "❌ Erro de conexão com o servidor.", true); }
}

async function adicionarLink() {
  const nome = document.getElementById("nomeLink").value;
  const url = document.getElementById("urlLink").value;
  if (!nome || !url) return mostrarMsg("msgLink", "Nome e URL são obrigatórios!", true);
  try {
    const json = await fetch(`${API}/links`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nome, descricao: document.getElementById("descricaoLink").value, url, icone: document.getElementById("iconeLink").value || "fa-solid fa-link" }) }).then(r => r.json());
    if (json.success) { mostrarMsg("msgLink", `✅ ${json.message}`); ["nomeLink","descricaoLink","urlLink","iconeLink"].forEach(id => document.getElementById(id).value = ""); }
    else mostrarMsg("msgLink", `❌ ${json.message}`, true);
  } catch { mostrarMsg("msgLink", "❌ Erro de conexão com o servidor.", true); }
}