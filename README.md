# Portfólio — Lucas da Silva Alves

## Stack
- **Backend**: Node.js + Express
- **ORM**: Prisma 6 (SQLite)
- **Frontend**: HTML + CSS + JS puro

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
└── package.json
```

## Setup (primeira vez)

```bash
# 1. Instalar dependências
npm install

# 2. Criar o banco e rodar o seed
npm run setup

# 3. Iniciar o servidor
npm start
```

## Comandos úteis

| Comando | O que faz |
|---|---|
| `npm start` | Inicia o servidor |
| `npm run setup` | Migra o banco + seed |
| `npm run db:seed` | Só roda o seed |
| `npm run db:studio` | Abre o Prisma Studio (GUI do banco) |

## Imagens esperadas em `/img/`
- `img_perfil.jpeg` — foto de perfil
- `header-img.jpg` — imagem de fundo do header
- `inovadores.png` — certificado Escola de Inovadores
- `pit.png` — certificado PIT
- `janosys.png` — screenshot do projeto Dashboard IBGE
- `noimg.png` — placeholder para itens sem imagem

## Senha do painel admin
`admin123` (altere em `src/script.js`)
