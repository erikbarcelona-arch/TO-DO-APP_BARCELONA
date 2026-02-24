const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const menuTaskList = document.getElementById('menu-task-list');

function createTaskElement(taskText, completed = false) {
    const li = document.createElement('li');
    li.className = 'task-item' + (completed ? ' completed' : '');

    const span = document.createElement('span');
    span.textContent = taskText;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const completeBtn = document.createElement('button');
    completeBtn.textContent = completed ? 'Undo' : 'Complete';
    completeBtn.className = 'complete';
    completeBtn.onclick = () => {
        li.classList.toggle('completed');
        completeBtn.textContent = li.classList.contains('completed') ? 'Undo' : 'Complete';
        updateMenuTasks();
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete';
    deleteBtn.onclick = () => {
        taskList.removeChild(li);
        updateMenuTasks();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);
    return li;
}

function updateMenuTasks() {
    menuTaskList.innerHTML = '';
    const tasks = taskList.querySelectorAll('.task-item');
    tasks.forEach(task => {
        const text = task.querySelector('span').textContent;
        const menuLi = document.createElement('li');
        menuLi.textContent = text;
        if (task.classList.contains('completed')) {
            menuLi.style.opacity = '0.6';
            menuLi.style.textDecoration = 'line-through';
        }
        menuTaskList.appendChild(menuLi);
    });
}

taskForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText) {
        const taskElement = createTaskElement(taskText);
        taskList.appendChild(taskElement);
        taskInput.value = '';
        updateMenuTasks();
    }
});
