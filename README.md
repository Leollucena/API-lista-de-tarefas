# 📝 API Lista de Tarefas

Uma aplicação completa de lista de tarefas (To-Do List) com API REST desenvolvida em Node.js, Express e MongoDB.

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0+-green)
![License](https://img.shields.io/badge/license-ISC-blue)

## ✨ Funcionalidades

- ✅ Criar tarefas
- ✅ Listar todas as tarefas
- ✅ Editar tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Deletar tarefas
- ✅ Filtrar por status (Todas, Pendentes, Concluídas)
- ✅ Estatísticas em tempo real
- ✅ Interface moderna e responsiva
- ✅ Documentação interativa com Swagger

## 🚀 Tecnologias

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **Swagger** - Documentação da API
- **CORS** - Compartilhamento de recursos

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilização (componentizada)
- **JavaScript** - Lógica e requisições

## 📦 Instalação Local

### Pré-requisitos
- Node.js 18+ instalado
- MongoDB instalado e rodando

### Passo a passo

1. **Clone o repositório**
```bash
git clone https://github.com/Leollucena/API-lista-de-tarefas.git
cd API-lista-de-tarefas
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```
Edite o arquivo `.env` se necessário.

4. **Inicie o MongoDB**
```bash
# macOS (com Homebrew)
brew services start mongodb-community@8.0

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

5. **Rode o servidor**
```bash
npm start
```

6. **Acesse a aplicação**
- **App**: http://localhost:3000
- **Swagger API Docs**: http://localhost:3000/api-docs

## 🌐 Deploy (Produção)

Quer hospedar na nuvem gratuitamente? Veja o guia completo:

👉 **[DEPLOY.md](./DEPLOY.md)** - Instruções passo a passo

## 📚 Documentação da API

### Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/tasks` | Lista todas as tarefas |
| POST | `/tasks` | Cria uma nova tarefa |
| PUT | `/tasks/:id` | Atualiza uma tarefa |
| DELETE | `/tasks/:id` | Deleta uma tarefa |

### Exemplo de requisição

**POST /tasks**
```json
{
  "title": "Estudar Node.js"
}
```

**PUT /tasks/:id**
```json
{
  "title": "Estudar Node.js e MongoDB",
  "completed": true
}
```

Documentação interativa completa disponível em `/api-docs`

## 📁 Estrutura do Projeto

```
API-lista-de-tarefas/
├── models/
│   └── Task.js                 # Model do MongoDB
├── public/
│   ├── css/
│   │   ├── components/         # Componentes CSS
│   │   ├── responsive/         # Estilos responsivos
│   │   ├── variables.css       # Variáveis globais
│   │   ├── reset.css           # Reset CSS
│   │   └── main.css            # Importa todos os CSS
│   ├── index.html              # Página principal
│   ├── app.js                  # Lógica do frontend
│   └── style.css               # CSS legado (obsoleto)
├── app.js                      # Servidor Express + Rotas
├── swagger.js                  # Configuração Swagger
├── package.json                # Dependências
├── .env                        # Variáveis de ambiente (não commitar)
├── .env.example                # Exemplo de variáveis
├── .gitignore                  # Arquivos ignorados
├── DEPLOY.md                   # Guia de deploy
└── README.md                   # Este arquivo

```

## 🎨 Interface

A interface conta com:
- 🌙 **Design dark mode** moderno
- 📱 **Totalmente responsivo** (mobile, tablet, desktop)
- ✨ **Animações suaves**
- 🎯 **UX intuitiva**
- 📊 **Dashboard com estatísticas**

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença ISC.

## 👤 Autor

**Leonardo Lucena**
- GitHub: [@Leollucena](https://github.com/Leollucena)

## 🙏 Agradecimentos

Projeto desenvolvido para aprendizado de:
- APIs RESTful
- Node.js e Express
- MongoDB e Mongoose
- Documentação com Swagger
- Deploy em produção
