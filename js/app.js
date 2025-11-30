// Sistema de Gestion de Tareas
// Proyecto para Actividad de Git
// 
// Historias de Usuario implementadas:
// HU-001: Funcionalidad para agregar nuevas tareas
// HU-002: Funcionalidad de busqueda de tareas
// HU-003: Seccion de estadisticas
// HU-004: Marcar tareas como completadas
// HU-005: Eliminar tareas con confirmacion

// Array para almacenar las tareas
let tasks = [];

// Cargar tareas del localStorage al iniciar
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    renderTasks();
    updateStats();
});

// Manejar el envio del formulario
document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();
    addTask();
});

// Manejar la busqueda
document.getElementById('searchInput').addEventListener('input', function(e) {
    searchTasks(e.target.value);
});

// Funcion para agregar una nueva tarea
function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;

    if (title === '') {
        alert('Por favor ingresa un titulo para la tarea');
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    updateStats();

    // Limpiar el formulario
    document.getElementById('taskForm').reset();
}

// Funcion para renderizar las tareas
function renderTasks(filteredTasks = null) {
    const container = document.getElementById('tasks');
    const tasksToRender = filteredTasks || tasks;

    if (tasksToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">No hay tareas</p>';
        return;
    }

    container.innerHTML = tasksToRender.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''} 
                onchange="toggleTask(${task.id})"
            >
            <div class="task-content">
                <div class="task-title">${task.title}</div>
                ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
            </div>
            <span class="task-priority priority-${task.priority}">${task.priority}</span>
            <button class="task-delete" onclick="deleteTask(${task.id})">Eliminar</button>
        </div>
    `).join('');
}

// Funcion para marcar tarea como completada
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Funcion para eliminar una tarea
function deleteTask(id) {
    if (confirm('¿Estas seguro de eliminar esta tarea?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Funcion para buscar tareas
function searchTasks(query) {
    if (query === '') {
        renderTasks();
        return;
    }

    const filtered = tasks.filter(task => 
        task.title.toLowerCase().includes(query.toLowerCase()) ||
        task.description.toLowerCase().includes(query.toLowerCase())
    );

    renderTasks(filtered);
}

// Funcion para actualizar estadisticas
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

// Guardar tareas en localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Cargar tareas desde localStorage
function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
    }
}

