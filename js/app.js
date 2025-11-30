// Sistema de Gestion de Tareas

let tasks = [];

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

function renderTasks(tasksToShow) {
    const container = document.getElementById('tasks');
    const list = tasksToShow || tasks;
    container.innerHTML = list.map(task => `
        <div class="task-item">
            <span>${task.title}</span>
        </div>
    `).join('');
}
