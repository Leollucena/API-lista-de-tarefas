
// ================== IMPORTS ==================
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const Task = require('./models/Task'); // modelo de tarefas
const { swaggerDocs } = require('./swagger'); // <--- adiciona aqui o Swagger

// ================== CONFIGURAÇÃO ==================
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// ================== CONEXÃO COM MONGO ==================
mongoose.connect('mongodb://127.0.0.1:27017/todoDB')
  .then(() => console.log('Conectado ao MongoDB'))
  .catch(err => console.error('Erro ao conectar no MongoDB:', err));


// ================== ROTAS ==================

// Rota de teste simples
app.get('/', (req, res) => {
  res.send('API de Lista de Tarefas funcionando!');
});

// Listar todas as tarefas
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Criar uma nova tarefa
app.post('/tasks', async (req, res) => {
  const task = new Task({ title: req.body.title });
  try {
    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Atualizar uma tarefa
app.put('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });

    task.title = req.body.title ?? task.title;
    task.completed = req.body.completed ?? task.completed;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Deletar uma tarefa
app.delete('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });

    await task.remove();
    res.json({ message: 'Tarefa deletada' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================== INICIAR SERVIDOR ==================
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  swaggerDocs(app, PORT);
});
