const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.link.deleteMany();
  await prisma.competencia.deleteMany();
  await prisma.projeto.deleteMany();
  await prisma.curso.deleteMany();
  await prisma.formacao.deleteMany();

  // Formações
  await prisma.formacao.createMany({
    data: [
      { instituicao: "FATEC - Centro Paula Souza", nivel: "Superior", curso: "Desenvolvimento de Software Multiplataforma", inicio: 2024, fim: null, atual: true },
      { instituicao: "ETEC - Centro Paula Souza", nivel: "Técnico", curso: "Desenvolvimento de Sistemas", inicio: 2022, fim: 2024, atual: false },
      { instituicao: "UNIP - Universidade Paulista", nivel: "Superior", curso: "Análise e Desenvolvimento de Sistemas", inicio: 2018, fim: 2019, atual: false },
      { instituicao: "Microcamp", nivel: "Técnico", curso: "Inglês", inicio: 2015, fim: 2018, atual: false },
      { instituicao: "Microcamp", nivel: "Técnico", curso: "Informática", inicio: 2016, fim: 2018, atual: false },
    ],
  });

  // Cursos
  await prisma.curso.createMany({
    data: [
      { nome: "Escola de Inovadores - INOVA CPS", cargaHoraria: 40, ano: 2025, imagem: "/img/inovadores.png" },
      { nome: "3º Science & Business Connection - PIT", cargaHoraria: 30, ano: 2025, imagem: "/img/pit.png" },
    ],
  });

  // Projetos
  await prisma.projeto.createMany({
    data: [
      {
        nome: "Dashboard Censo IBGE 2010 x 2022 — SJC",
        descricao: "Aplicação web para visualização comparativa dos dados do Censo IBGE entre 2010 e 2022 em São José dos Campos, com gráficos dinâmicos, filtros por região e análise por faixa etária.",
        tecnologias: "HTML, CSS, JavaScript, Chart.js",
        link: "https://github.com/LuccasLukaDev/Janosys-Project",
        imagem: "/img/janosys.png",
      },
    ],
  });

  // Competências técnicas por categoria (usando ícones devicons)
  await prisma.competencia.createMany({
    data: [
      // Frontend
      { nome: "HTML5", tipo: "frontend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg" },
      { nome: "CSS3", tipo: "frontend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg" },
      { nome: "JavaScript", tipo: "frontend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { nome: "Bootstrap", tipo: "frontend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg" },
      // Backend
      { nome: "Java", tipo: "backend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original-wordmark.svg" },
      { nome: "Python", tipo: "backend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg" },
      { nome: "PHP", tipo: "backend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { nome: "MySQL", tipo: "backend", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg" },
      // DevOps
      { nome: "AWS", tipo: "devops", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { nome: "Docker", tipo: "devops", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original-wordmark.svg" },
      { nome: "Git", tipo: "devops", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original-wordmark.svg" },
      // Mobile
      { nome: "Android Studio", tipo: "mobile", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/androidstudio/androidstudio-original.svg" },
      { nome: "Expo", tipo: "mobile", imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original-wordmark.svg" },
      // Interpessoais
      { nome: "Comunicação", tipo: "interpessoais", imagem: "" },
      { nome: "Trabalho em equipe", tipo: "interpessoais", imagem: "" },
      { nome: "Organização", tipo: "interpessoais", imagem: "" },
      { nome: "Resolução de problemas", tipo: "interpessoais", imagem: "" },
      { nome: "Proatividade", tipo: "interpessoais", imagem: "" },
      { nome: "Aprendizado contínuo", tipo: "interpessoais", imagem: "" },
    ],
  });

  // Links
  await prisma.link.createMany({
    data: [
      { nome: "LinkedIn", descricao: "Perfil profissional", url: "https://www.linkedin.com/", icone: "fa-brands fa-linkedin" },
      { nome: "GitHub", descricao: "Repositórios e projetos", url: "https://github.com/LuccasLukaDev", icone: "fa-brands fa-github" },
      { nome: "Email", descricao: "Contato profissional", url: "mailto:luccaslukadev@gmail.com", icone: "fa-solid fa-envelope" },
    ],
  });

  console.log("✅ Seed concluído!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });