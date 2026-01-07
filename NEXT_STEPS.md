# 🚀 Próximos Passos para Deploy

## ✅ O que já está pronto

1. ✅ Código configurado com variáveis de ambiente
2. ✅ Frontend detecta automaticamente produção/desenvolvimento
3. ✅ Documentação completa (README + DEPLOY)
4. ✅ .gitignore configurado
5. ✅ Projeto pronto para GitHub

---

## 📋 Checklist de Deploy

### 1️⃣ Subir código para o GitHub

```bash
# Se ainda não inicializou o git
git init

# Adicionar arquivos
git add .

# Fazer commit
git commit -m "feat: API completa com frontend e deploy config"

# Conectar ao repositório remoto (já existe)
git remote -v

# Se não tiver remote, adicione:
# git remote add origin https://github.com/Leollucena/API-lista-de-tarefas.git

# Enviar para o GitHub
git push -u origin main
```

### 2️⃣ Configurar MongoDB Atlas

📄 Siga as instruções em **[DEPLOY.md](./DEPLOY.md)** seção "PASSO 1"

⏱️ Tempo estimado: 10 minutos

Você vai precisar:
- [ ] Criar conta no MongoDB Atlas
- [ ] Criar cluster gratuito
- [ ] Criar usuário do banco
- [ ] Liberar acesso de qualquer IP
- [ ] Copiar connection string

### 3️⃣ Deploy no Render.com

📄 Siga as instruções em **[DEPLOY.md](./DEPLOY.md)** seção "PASSO 2"

⏱️ Tempo estimado: 15 minutos

Você vai precisar:
- [ ] Criar conta no Render.com
- [ ] Conectar repositório GitHub
- [ ] Configurar variáveis de ambiente
- [ ] Aguardar build e deploy

### 4️⃣ Testar

Após deploy, teste:
- [ ] Acessar URL do Render
- [ ] Criar uma tarefa
- [ ] Editar tarefa
- [ ] Marcar como concluída
- [ ] Deletar tarefa
- [ ] Verificar Swagger em `/api-docs`

---

## 🎯 Alternativas de Deploy

### Opção A: Render.com (Recomendado)
- ✅ Gratuito
- ✅ Fácil de usar
- ✅ Deploy automático do GitHub
- ⚠️ App "dorme" após inatividade (30-50 segundos para acordar)

### Opção B: Railway.app
- ✅ Gratuito (500 horas/mês)
- ✅ Mais rápido que Render
- ✅ Inclui MongoDB gratuito
- 📝 Limite de horas/mês

### Opção C: Vercel
- ✅ Gratuito
- ✅ Super rápido
- ✅ Ótimo para frontend
- ⚠️ Melhor para serverless (ajustes necessários)

### Opção D: Heroku
- ⚠️ Não é mais gratuito
- 💰 A partir de $5/mês

---

## 💡 Dicas Importantes

### MongoDB Atlas
- Escolha região **São Paulo** (AWS) para menor latência no Brasil
- Connection string deve ter formato: `mongodb+srv://...`
- **NUNCA** comite a connection string no código!

### Render.com
- Primeiro deploy pode levar 5-10 minutos
- App gratuito "dorme" após 15min de inatividade
- Primeira requisição após "dormir" demora ~30-50 segundos
- Para manter "acordado", use serviços como UptimeRobot (grátis)

### Variáveis de Ambiente
No Render, adicione:
```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.xxxxx.mongodb.net/todoDB
NODE_ENV=production
```

### Domínio Customizado (Opcional)
- Render oferece: `sua-app.onrender.com`
- Pode conectar domínio próprio (ex: `tarefas.seunome.com`)

---

## 🆘 Problemas Comuns

### "App não abre após deploy"
✅ Aguarde 1-2 minutos e tente novamente
✅ Verifique logs no dashboard do Render
✅ Confirme variáveis de ambiente

### "Erro ao conectar MongoDB"
✅ Verifique connection string (sem espaços)
✅ Substitua `<password>` pela senha real
✅ Confirme que liberou IP 0.0.0.0/0

### "GitHub não detecta mudanças"
```bash
git status
git add .
git commit -m "fix: ajustes"
git push
```

---

## 📞 Precisa de Ajuda?

1. Verifique a documentação: [DEPLOY.md](./DEPLOY.md)
2. Confira os logs no Render
3. Teste localmente primeiro: `npm start`
4. Abra uma issue no GitHub

---

## 🎉 Após Deploy

Compartilhe com seus amigos:

**URL da App**: `https://sua-app.onrender.com`  
**API Docs**: `https://sua-app.onrender.com/api-docs`

Todos usarão o mesmo banco de dados MongoDB Atlas! 🚀
