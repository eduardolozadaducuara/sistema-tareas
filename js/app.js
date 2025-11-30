// Sistema de Gestion de Tareas

let tasks = [];

// HU-003: Funcion para actualizar estadisticas
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

// Actualizar stats al cargar
document.addEventListener('DOMContentLoaded', updateStats);
