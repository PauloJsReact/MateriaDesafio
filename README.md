# MateriaDesafio

CRUD de usuários feito para a faculdade: API em Node.js com Express e MongoDB, e front-end em HTML, Bootstrap e JavaScript.

> 🚧 Em desenvolvimento.

## Tecnologias
Node.js · Express · MongoDB (Mongoose) · bcryptjs · Bootstrap · JavaScript

## Funcionalidades
- Cadastro de usuário com senha criptografada (hash com bcrypt)
- Listagem, busca por id, atualização e remoção de usuários
- Página que exibe os dados do usuário cadastrado

## Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/usuario` | Lista todos os usuários |
| GET | `/usuario/:id` | Busca um usuário pelo id |
| POST | `/usuario` | Cria um usuário (`name`, `email`, `password`) |
| PUT | `/usuario/:id` | Atualiza um usuário |
| DELETE | `/usuario/:id` | Remove um usuário |

## Como rodar

### Back-end
```bash
cd Back
npm install
```
Crie um arquivo `.env` em `Back/` (use o `.env.example` como modelo):
```
PORT=3000
MONGO_URI=sua_string_de_conexao
```
Inicie o servidor:
```bash
npm run dev
```

### Front-end
Abra a pasta `Front` com a extensão **Live Server** (porta 5500, a liberada no CORS) e acesse `pages/Cadastro/index.html`.

## Próximos passos
- Tela de login
- Telas para editar e remover usuários

## Autor
Paulo Henrique · [LinkedIn] · [e-mail]
