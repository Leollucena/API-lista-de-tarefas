// API Base URL - detecta automaticamente se está em produção ou desenvolvimento
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000' 
    : window.location.origin;

// State
let tasks = [];
let currentFilter = 'all';

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const filterButtons = document.querySelectorAll('.filter-btn');

// Stats Elements
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    taskForm.addEventListener('submit', handleAddTask);
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTasks();
        });
    });
}

// Load Tasks from API
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        if (!response.ok) throw new Error('Erro ao carregar tarefas');
        
        tasks = await response.json();
        renderTasks();
        updateStats();
    } catch (error) {
        console.error('Erro:', error);
        showToast('Erro ao carregar tarefas', 'error');
    }
}

// Add Task
async function handleAddTask(e) {
    e.preventDefault();
    
    const title = taskInput.value.trim();
    if (!title) return;
    
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title })
        });
        
        if (!response.ok) throw new Error('Erro ao criar tarefa');
        
        const newTask = await response.json();
        tasks.push(newTask);
        
        taskInput.value = '';
        renderTasks();
        updateStats();
        showToast('Tarefa adicionada com sucesso!', 'success');
    } catch (error) {
        console.error('Erro:', error);
        showToast('Erro ao adicionar tarefa', 'error');
    }
}

// Toggle Task Completion
async function toggleTask(taskId) {
    const task = tasks.find(t => t._id === taskId);
    if (!task) return;
    
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                title: task.title,
                completed: !task.completed 
            })
        });
        
        if (!response.ok) throw new Error('Erro ao atualizar tarefa');
        
        const updatedTask = await response.json();
        const index = tasks.findIndex(t => t._id === taskId);
        tasks[index] = updatedTask;
        
        renderTasks();
        updateStats();
        showToast(updatedTask.completed ? 'Tarefa concluída! 🎉' : 'Tarefa reaberta', 'success');
    } catch (error) {
        console.error('Erro:', error);
        showToast('Erro ao atualizar tarefa', 'error');
    }
}

// Edit Task
async function editTask(taskId) {
    const task = tasks.find(t => t._id === taskId);
    if (!task) return;
    
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    const titleElement = taskElement.querySelector('.task-title');
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'task-edit-input';
    input.value = task.title;
    
    titleElement.replaceWith(input);
    input.focus();
    input.select();
    
    const saveEdit = async () => {
        const newTitle = input.value.trim();
        if (!newTitle) {
            input.replaceWith(titleElement);
            return;
        }
        
        try {
            const response = await fetch(`${API_URL}/tasks/${taskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ 
                    title: newTitle,
                    completed: false  // Desmarca ao editar
                })
            });
            
            if (!response.ok) throw new Error('Erro ao editar tarefa');
            
            const updatedTask = await response.json();
            const index = tasks.findIndex(t => t._id === taskId);
            tasks[index] = updatedTask;
            
            renderTasks();
            updateStats();
            showToast('Tarefa editada com sucesso!', 'success');
        } catch (error) {
            console.error('Erro:', error);
            showToast('Erro ao editar tarefa', 'error');
            input.replaceWith(titleElement);
        }
    };
    
    input.addEventListener('blur', saveEdit);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit();
        } else if (e.key === 'Escape') {
            input.replaceWith(titleElement);
        }
    });
}

// Delete Task
async function deleteTask(taskId) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;
    
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Erro ao deletar tarefa');
        
        tasks = tasks.filter(t => t._id !== taskId);
        
        renderTasks();
        updateStats();
        showToast('Tarefa removida', 'success');
    } catch (error) {
        console.error('Erro:', error);
        showToast('Erro ao deletar tarefa', 'error');
    }
}

// Render Tasks
function renderTasks() {
    // Filter tasks
    let filteredTasks = tasks;
    if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    } else if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(t => !t.completed);
    }
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        emptyState.classList.remove('hidden');
        tasksList.innerHTML = '';
        return;
    }
    
    emptyState.classList.add('hidden');
    
    // Render tasks
    tasksList.innerHTML = filteredTasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task._id}">
            <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                 onclick="toggleTask('${task._id}')">
            </div>
            <div class="task-content">
                <div class="task-title">${escapeHtml(task.title)}</div>
            </div>
            <div class="task-actions">
                <button class="task-btn edit" onclick="editTask('${task._id}')" title="Editar">
                    ✏️
                </button>
                <button class="task-btn delete" onclick="deleteTask('${task._id}')" title="Excluir">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
}

// Update Stats
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    
    // Force reflow
    void toast.offsetWidth;
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
