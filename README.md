# Portfólio — Lucas da Silva Alves

## Stack
- **Backend**: Node.js + Express
- **ORM**: Prisma 6 (MySQL)
- **Frontend**: HTML + CSS + JS puro

---

## Estrutura
```
portfolio/
├── prisma/
│   ├── schema.prisma   ← modelo do banco
│   └── seed.js         ← dados iniciais
├── src/
│   ├── index.html
│   ├── indexAdm.html
│   ├── style.css
│   ├── styleAdm.css
│   ├── script.js
│   └── scriptAdm.js
├── img/                ← coloque suas imagens aqui
├── server.js
├── .env
└── package.json
```

---

## Passo a passo completo (primeira vez)

### 1. Instalar dependências
```bash
npm install
```

### 2. Criar o banco de dados no MySQL
Abra o MySQL Workbench ou o terminal do MySQL e rode:
```sql
CREATE DATABASE portfolio;
```
> Pode usar qualquer nome, só lembre de colocar o mesmo no `.env`

### 3. Configurar o arquivo `.env`
Crie um arquivo chamado `.env` na raiz do projeto (mesma pasta do `server.js`) com o seguinte conteúdo:
```env
DATABASE_URL="mysql://usuario:senha@localhost:3306/portfolio"
```
Substitua:
- `usuario` → seu usuário do MySQL (normalmente `root`)
- `senha` → sua senha do MySQL
- `portfolio` → nome do banco que você criou

Exemplo real:
```env
DATABASE_URL="mysql://root:1234@localhost:3306/portfolio"
```

### 4. Rodar a migration (criar as tabelas)
```bash
npx prisma migrate dev --name init
```
Isso cria todas as tabelas no banco automaticamente.

### 5. Popular o banco com os dados iniciais (seed)
```bash
node prisma/seed.js
```
Isso insere as formações, cursos, projetos, competências e links iniciais.

### 6. Iniciar o servidor
```bash
npm start
```

### 7. Acessar no navegador
- Portfólio: http://localhost:3000
- Painel admin: http://localhost:3000/admin
- Senha do admin: `admin123`

---

## Comandos úteis

| Comando | O que faz |
|---|---|
| `npm start` | Inicia o servidor |
| `npm run setup` | Roda migration + seed de uma vez |
| `node prisma/seed.js` | Só roda o seed (apaga e recria os dados) |
| `npx prisma migrate dev` | Roda migrations pendentes |
| `npx prisma studio` | Abre GUI visual do banco no navegador |
| `npx kill-port 3000` | Mata o processo na porta 3000 se travar |

---

## Se trocar de máquina ou clonar o projeto

```bash
npm install
# configure o .env com os dados do MySQL da nova máquina
npx prisma migrate dev --name init
node prisma/seed.js
npm start
```

---

## Imagens esperadas em `/img/`
- `img_perfil.jpeg` — foto de perfil
- `header-img.jpg` — imagem de fundo do header
- `inovadores.png` — certificado Escola de Inovadores
- `pit.png` — certificado PIT
- `janosys.png` — screenshot do projeto Dashboard IBGE
- `noimg.png` — placeholder para itens sem imagem

> Imagens enviadas pelo painel admin são salvas automaticamente nessa pasta.

---

## Observações

- O arquivo `.env` **nunca deve ser commitado** no Git (já está no `.gitignore`)
- Se rodar `node prisma/seed.js` novamente, os dados são **apagados e recriados** do zero
- Para mudar a senha do admin, edite `src/script.js` na função `acessarAdmin()`