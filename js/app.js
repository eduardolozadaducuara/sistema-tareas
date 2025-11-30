// Sistema de Gestion de Tareas

let tasks = [];

// HU-005: Funcion para eliminar tareas
function deleteTask(id) {
    if (confirm('¿Seguro que desea eliminar esta tarea?')) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
    }
}

function renderTasks() {
    const container = document.getElementById('tasks');
    container.innerHTML = tasks.map(task => `
        <div class="task-item">
            <span class="task-title">${task.title}</span>
            <button class="btn-delete" onclick="deleteTask(${task.id})">Eliminar</button>
        </div>
    `).join('');
}
