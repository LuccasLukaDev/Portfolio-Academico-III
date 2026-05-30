const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "src")));
app.use("/img", express.static(path.join(__dirname, "img")));

// ─── MULTER CONFIG ─────────────────────────────────────────────────────────────

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "img")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]/g, "_");
    cb(null, Date.now() + "-" + base + ext);
  },
});
const upload = multer({ storage });

// ─── FORMAÇÕES ─────────────────────────────────────────────────────────────────

app.get("/api/formacoes", async (req, res) => {
  try {
    const data = await prisma.formacao.findMany({ orderBy: { id: "asc" } });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.get("/api/formacoes/:id", async (req, res) => {
  try {
    const data = await prisma.formacao.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!data) return res.status(404).json({ success: false, message: "Formação não encontrada" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.post("/api/formacoes", async (req, res) => {
  const { instituicao, nivel, curso, inicio, fim, atual } = req.body;
  if (!instituicao || !nivel || !curso || !inicio)
    return res.status(400).json({ success: false, message: "Campos obrigatórios: instituicao, nivel, curso, inicio" });
  try {
    const data = await prisma.formacao.create({
      data: {
        instituicao,
        nivel,
        curso,
        inicio: parseInt(inicio),
        fim: fim ? parseInt(fim) : null,
        atual: atual === true || atual === "true",
      },
    });
    res.status(201).json({ success: true, message: "Formação adicionada", data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.put("/api/formacoes/:id", async (req, res) => {
  const { instituicao, nivel, curso, inicio, fim, atual } = req.body;
  try {
    const data = await prisma.formacao.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(instituicao && { instituicao }),
        ...(nivel && { nivel }),
        ...(curso && { curso }),
        ...(inicio && { inicio: parseInt(inicio) }),
        ...(fim !== undefined && { fim: fim ? parseInt(fim) : null }),
        ...(atual !== undefined && { atual: atual === true || atual === "true" }),
      },
    });
    res.json({ success: true, message: "Formação atualizada", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Formação não encontrada" });
    res.status(500).json({ success: false, message: e.message });
  }
});

app.delete("/api/formacoes/:id", async (req, res) => {
  try {
    const data = await prisma.formacao.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: "Formação removida", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Formação não encontrada" });
    res.status(500).json({ success: false, message: e.message });
  }
});

// ─── CURSOS ────────────────────────────────────────────────────────────────────

app.get("/api/cursos", async (req, res) => {
  try {
    const data = await prisma.curso.findMany({ orderBy: { id: "asc" } });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.get("/api/cursos/:id", async (req, res) => {
  try {
    const data = await prisma.curso.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!data) return res.status(404).json({ success: false, message: "Curso não encontrado" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.post("/api/cursos", upload.single("imagem"), async (req, res) => {
  const { nome, cargaHoraria, ano } = req.body;
  if (!nome) return res.status(400).json({ success: false, message: "Campo obrigatório: nome" });
  try {
    const data = await prisma.curso.create({
      data: {
        nome,
        cargaHoraria: cargaHoraria ? parseInt(cargaHoraria) : null,
        ano: ano ? parseInt(ano) : null,
        imagem: req.file ? `/img/${req.file.filename}` : "/img/noimg.png",
      },
    });
    res.status(201).json({ success: true, message: "Curso adicionado", data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.put("/api/cursos/:id", upload.single("imagem"), async (req, res) => {
  const { nome, cargaHoraria, ano } = req.body;
  try {
    const data = await prisma.curso.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(nome && { nome }),
        ...(cargaHoraria !== undefined && { cargaHoraria: cargaHoraria ? parseInt(cargaHoraria) : null }),
        ...(ano !== undefined && { ano: ano ? parseInt(ano) : null }),
        ...(req.file && { imagem: `/img/${req.file.filename}` }),
      },
    });
    res.json({ success: true, message: "Curso atualizado", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Curso não encontrado" });
    res.status(500).json({ success: false, message: e.message });
  }
});

app.delete("/api/cursos/:id", async (req, res) => {
  try {
    const data = await prisma.curso.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: "Curso removido", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Curso não encontrado" });
    res.status(500).json({ success: false, message: e.message });
  }
});

// ─── PROJETOS ──────────────────────────────────────────────────────────────────

app.get("/api/projetos", async (req, res) => {
  try {
    const data = await prisma.projeto.findMany({ orderBy: { id: "asc" } });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.get("/api/projetos/:id", async (req, res) => {
  try {
    const data = await prisma.projeto.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!data) return res.status(404).json({ success: false, message: "Projeto não encontrado" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.post("/api/projetos", upload.single("imagem"), async (req, res) => {
  const { nome, descricao, tecnologias, link } = req.body;
  if (!nome || !descricao)
    return res.status(400).json({ success: false, message: "Campos obrigatórios: nome, descricao" });
  try {
    const data = await prisma.projeto.create({
      data: {
        nome,
        descricao,
        tecnologias: tecnologias || "",
        link: link || "",
        imagem: req.file ? `/img/${req.file.filename}` : "/img/noimg.png",
      },
    });
    res.status(201).json({ success: true, message: "Projeto adicionado", data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.put("/api/projetos/:id", upload.single("imagem"), async (req, res) => {
  const { nome, descricao, tecnologias, link } = req.body;
  try {
    const data = await prisma.projeto.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(nome && { nome }),
        ...(descricao && { descricao }),
        ...(tecnologias !== undefined && { tecnologias }),
        ...(link !== undefined && { link }),
        ...(req.file && { imagem: `/img/${req.file.filename}` }),
      },
    });
    res.json({ success: true, message: "Projeto atualizado", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Projeto não encontrado" });
    res.status(500).json({ success: false, message: e.message });
  }
});

app.delete("/api/projetos/:id", async (req, res) => {
  try {
    const data = await prisma.projeto.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: "Projeto removido", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Projeto não encontrado" });
    res.status(500).json({ success: false, message: e.message });
  }
});

// ─── COMPETÊNCIAS ──────────────────────────────────────────────────────────────

const TIPOS_TECNICOS = ["frontend", "backend", "devops", "mobile"];

function buildCompetenciasResponse(all) {
  return {
    frontend:      all.filter(c => c.tipo === "frontend").map(c => ({ nome: c.nome, imagem: c.imagem })),
    backend:       all.filter(c => c.tipo === "backend").map(c => ({ nome: c.nome, imagem: c.imagem })),
    devops:        all.filter(c => c.tipo === "devops").map(c => ({ nome: c.nome, imagem: c.imagem })),
    mobile:        all.filter(c => c.tipo === "mobile").map(c => ({ nome: c.nome, imagem: c.imagem })),
    interpessoais: all.filter(c => c.tipo === "interpessoais").map(c => c.nome),
  };
}

app.get("/api/competencias", async (req, res) => {
  try {
    const all = await prisma.competencia.findMany({ orderBy: { id: "asc" } });
    res.json({ success: true, data: buildCompetenciasResponse(all) });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.post("/api/competencias", upload.single("imagem"), async (req, res) => {
  const { nome, tipo } = req.body;
  const tiposValidos = [...TIPOS_TECNICOS, "interpessoais"];
  if (!tipo || !tiposValidos.includes(tipo))
    return res.status(400).json({ success: false, message: "Tipo inválido." });
  if (tipo === "interpessoais" && !nome)
    return res.status(400).json({ success: false, message: "Nome é obrigatório para interpessoais." });
  if (TIPOS_TECNICOS.includes(tipo) && !req.file)
    return res.status(400).json({ success: false, message: "Imagem é obrigatória para categorias técnicas." });
  try {
    await prisma.competencia.create({
      data: {
        nome: nome || req.file.originalname.replace(/\.[^.]+$/, ""),
        tipo,
        imagem: req.file ? `/img/${req.file.filename}` : "",
      },
    });
    const all = await prisma.competencia.findMany({ orderBy: { id: "asc" } });
    res.status(201).json({ success: true, message: "Competência adicionada", data: buildCompetenciasResponse(all) });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.delete("/api/competencias", async (req, res) => {
  const { tipo, nome } = req.body;
  if (!tipo || !nome)
    return res.status(400).json({ success: false, message: "Campos obrigatórios: tipo, nome" });
  try {
    const record = await prisma.competencia.findFirst({ where: { nome, tipo } });
    if (!record) return res.status(404).json({ success: false, message: "Competência não encontrada" });
    await prisma.competencia.delete({ where: { id: record.id } });
    const all = await prisma.competencia.findMany({ orderBy: { id: "asc" } });
    res.json({ success: true, message: "Competência removida", data: buildCompetenciasResponse(all) });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// ─── LINKS ─────────────────────────────────────────────────────────────────────

app.get("/api/links", async (req, res) => {
  try {
    const data = await prisma.link.findMany({ orderBy: { id: "asc" } });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.get("/api/links/:id", async (req, res) => {
  try {
    const data = await prisma.link.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!data) return res.status(404).json({ success: false, message: "Link não encontrado" });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.post("/api/links", async (req, res) => {
  const { nome, descricao, url, icone } = req.body;
  if (!nome || !url)
    return res.status(400).json({ success: false, message: "Campos obrigatórios: nome, url" });
  try {
    const data = await prisma.link.create({
      data: {
        nome,
        descricao: descricao || "",
        url,
        icone: icone || "fa-solid fa-link",
      },
    });
    res.status(201).json({ success: true, message: "Link adicionado", data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

app.put("/api/links/:id", async (req, res) => {
  const { nome, descricao, url, icone } = req.body;
  try {
    const data = await prisma.link.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(nome && { nome }),
        ...(descricao !== undefined && { descricao }),
        ...(url && { url }),
        ...(icone && { icone }),
      },
    });
    res.json({ success: true, message: "Link atualizado", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Link não encontrado" });
    res.status(500).json({ success: false, message: e.message });
  }
});

app.delete("/api/links/:id", async (req, res) => {
  try {
    const data = await prisma.link.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: "Link removido", data });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ success: false, message: "Link não encontrado" });
    res.status(500).json({ success: false, message: e.message });
  }
});

// ─── FRONTEND ──────────────────────────────────────────────────────────────────

app.get("/admin", (req, res) => res.sendFile(path.join(__dirname, "src", "indexAdm.html")));
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "src", "index.html")));

// ─── START ─────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`\n📡 Rotas disponíveis:`);
  console.log(`  GET/POST/PUT/DELETE  /api/formacoes`);
  console.log(`  GET/POST/PUT/DELETE  /api/cursos`);
  console.log(`  GET/POST/PUT/DELETE  /api/projetos`);
  console.log(`  GET/POST/PUT/DELETE  /api/competencias`);
  console.log(`  GET/POST/PUT/DELETE  /api/links`);
});

// Graceful shutdown
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});