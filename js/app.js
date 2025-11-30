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
    document.getElementById('taskForm').reset();
}

function renderTasks() {
    const container = document.getElementById('tasks');
    container.innerHTML = tasks.map(task => `
        <div class="task-item">
            <span class="task-title">${task.title}</span>
            <span class="task-priority priority-${task.priority}">${task.priority}</span>
        </div>
    `).join('');
}
