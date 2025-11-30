// Sistema de Gestion de Tareas

let tasks = [];

// HU-001: Funcion para agregar tareas
document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();
    addTask();
});

function addTask() {
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const priority = document.getElementById('taskPriority').value;
    
    const task = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        completed: false
    };
    
    tasks.push(task);
    renderTasks();
    updateStats();
    document.getElementById('taskForm').reset();
}

// HU-002: Funcion para buscar tareas
document.getElementById('searchInput').addEventListener('input', function(e) {
    searchTasks(e.target.value);
});

function searchTasks(query) {
    const filtered = tasks.filter(task => 
        task.title.toLowerCase().includes(query.toLowerCase()) ||
        task.description.toLowerCase().includes(query.toLowerCase())
    );
    renderTasks(filtered);
}

// HU-003: Funcion para actualizar estadisticas
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

// HU-004: Funcion para marcar tarea como completada
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
    }
}

// HU-005: Funcion para eliminar tareas
function deleteTask(id) {
    if (confirm('¿Seguro que desea eliminar esta tarea?')) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
        updateStats();
    }
}

function renderTasks(tasksToShow) {
    const container = document.getElementById('tasks');
    const list = tasksToShow || tasks;
    container.innerHTML = list.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-title">${task.title}</span>
            <span class="task-priority priority-${task.priority}">${task.priority}</span>
            <button class="btn-delete" onclick="deleteTask(${task.id})">Eliminar</button>
        </div>
    `).join('');
}

// Actualizar stats al cargar
document.addEventListener('DOMContentLoaded', updateStats);
