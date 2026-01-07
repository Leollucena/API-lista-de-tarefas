# 🚀 Deploy - API Lista de Tarefas

## 📋 Pré-requisitos

Você vai precisar criar contas grátis em:
1. **MongoDB Atlas** - Banco de dados na nuvem
2. **Render.com** - Hospedagem do backend
3. **GitHub** - Para versionar o código

---

## 🗄️ PASSO 1: Configurar MongoDB Atlas

### 1.1 Criar conta
1. Acesse: https://www.mongodb.com/cloud/atlas/register
2. Crie uma conta gratuita

### 1.2 Criar Cluster
1. Clique em **"Build a Database"**
2. Escolha **FREE** (M0 Sandbox)
3. Escolha a região mais próxima (ex: São Paulo)
4. Clique em **"Create"**

### 1.3 Configurar acesso
1. **Database Access** (menu lateral):
   - Clique em **"Add New Database User"**
   - Username: `todouser` (ou outro)
   - Password: Gere uma senha forte (ANOTE!)
   - Clique em **"Add User"**

2. **Network Access** (menu lateral):
   - Clique em **"Add IP Address"**
   - Clique em **"Allow Access from Anywhere"** (0.0.0.0/0)
   - Clique em **"Confirm"**

### 1.4 Obter Connection String
1. Volte para **"Database"**
2. Clique em **"Connect"**
3. Escolha **"Connect your application"**
4. Copie a string (algo como):
   ```
   mongodb+srv://todouser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **IMPORTANTE**: Substitua `<password>` pela senha que você criou!

---

## 🌐 PASSO 2: Deploy no Render.com

### 2.1 Preparar código
1. Certifique-se que seu código está no GitHub
2. Se não estiver, vou te ajudar a subir!

### 2.2 Criar conta no Render
1. Acesse: https://render.com
2. Faça login com GitHub

### 2.3 Criar Web Service
1. Clique em **"New +"** → **"Web Service"**
2. Conecte seu repositório GitHub
3. Configure:
   - **Name**: `api-lista-tarefas`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

### 2.4 Adicionar variáveis de ambiente
Na seção **"Environment Variables"**, adicione:

```
MONGODB_URI = sua-connection-string-aqui
NODE_ENV = production
```

4. Clique em **"Create Web Service"**

---

## 📱 PASSO 3: Atualizar Frontend

Depois do deploy, você receberá uma URL tipo:
`https://api-lista-tarefas.onrender.com`

Atualize o arquivo `public/app.js`:
```javascript
const API_URL = 'https://api-lista-tarefas.onrender.com';
```

---

## ✅ Testar

1. Acesse: `https://api-lista-tarefas.onrender.com`
2. Teste as rotas no Swagger: `https://api-lista-tarefas.onrender.com/api-docs`

---

## 🎉 Compartilhar

Agora seus amigos podem acessar:
- **App**: `https://api-lista-tarefas.onrender.com`
- **API Docs**: `https://api-lista-tarefas.onrender.com/api-docs`

Todos usarão o mesmo banco de dados e verão as mesmas tarefas!

---

## 🆘 Problemas Comuns

### App não carrega
- Aguarde 1-2 minutos no primeiro acesso (Render "acorda" o app)
- Verifique os logs no dashboard do Render

### Erro de conexão ao MongoDB
- Confira se substituiu `<password>` na connection string
- Verifique se liberou acesso de qualquer IP (0.0.0.0/0)

### Ainda com dúvidas?
Chame o suporte! 😊
