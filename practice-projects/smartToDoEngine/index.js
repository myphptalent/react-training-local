
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const statusFilterSelect = document.getElementById('statusFilterSelect');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
console.log('Loaded tasks:', tasks);

let currentSearchTerm = '';
let currentStatusFilter = '';

function render() {
    let filteredTasks = tasks;
    
    // search filter
    if (currentSearchTerm) {
        filteredTasks = filteredTasks.filter(task => task.text.toLowerCase().includes(currentSearchTerm));
    }
    
    // status filter
    if (currentStatusFilter) {
        filteredTasks = filteredTasks.filter(task => task.status === currentStatusFilter);
    }
    
    if (currentSearchTerm || currentStatusFilter) {
        renderFilteredTasks(filteredTasks);
    } else {
        renderTasks();
    }
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        li.dataset.id = task.id;
        li.style.textDecoration = task.status === 'Inactive' ? 'line-through' : 'none';
        li.style.opacity = task.status === 'Inactive' ? '0.6' : '1';
        li.style.marginBottom = "10px";

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.onclick = () => editTask(task.id);

        const statusButton = document.createElement('button');
        statusButton.textContent = task.status === 'Active' ? 'Mark Inactive' : 'Mark Active';
        statusButton.onclick = () => toggleStatus(task.id);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => deleteTask(task.id);

        li.appendChild(editButton);
        li.appendChild(statusButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText) {
        tasks.push({ id: Date.now(), text: taskText, status: 'Active' });
        taskInput.value = '';
        console.log('Loaded tasks:', tasks);
        localStorage.setItem('tasks', JSON.stringify(tasks)); // Save
        render();
    } else {
        alert('Please enter a task');
        taskInput.focus();
    }
}


function editTask(id) {
    
    const task = tasks.find(t => t.id === id);
    if (task) {
        const newTaskText = prompt('Edit task:', task.text);
        //console.log(typeof newTaskText);
        //console.log('Outside', newTaskText);
        if (newTaskText !== null && newTaskText.trim() !== '') {
            task.text = newTaskText.trim();
            localStorage.setItem('tasks', JSON.stringify(tasks)); // Save
            render();
        }
    }
}

function toggleStatus(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.status = task.status === 'Active' ? 'Inactive' : 'Active';
        localStorage.setItem('tasks', JSON.stringify(tasks)); // Update status
        render();
    }
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        const index = tasks.findIndex(t => t.id === id);
        //console.log('id:', id, 'index:', index);
        if (index !== -1) {
            tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks)); // Save after deletion.
            render();
        }
    }
}


function debounce(func, delay) {
    let timerId;
    return function(...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => func.apply(this, args), delay);
    };
}

function searchTasks() {
    currentSearchTerm = searchInput.value.toLowerCase();
    render();
}

function filterByStatus() {
    currentStatusFilter = statusFilterSelect.value;
    render();
}


function renderFilteredTasks(filteredTasks) {
    taskList.innerHTML = '';
    filteredTasks.forEach((task) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        li.dataset.id = task.id;
        li.style.textDecoration = task.status === 'Inactive' ? 'line-through' : 'none';
        li.style.opacity = task.status === 'Inactive' ? '0.6' : '1';
        li.style.marginBottom = "10px";

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.onclick = () => editTask(task.id);

        const statusButton = document.createElement('button');
        statusButton.textContent = task.status === 'Active' ? 'Mark Inactive' : 'Mark Active';
        statusButton.onclick = () => toggleStatus(task.id);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => deleteTask(task.id);

        li.appendChild(editButton);
        li.appendChild(statusButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

function sortTasks() {
    const sortOrder = sortSelect.value;
    if (sortOrder === 'asc') {
        tasks.sort((a, b) => a.text.localeCompare(b.text));
    } else if (sortOrder === 'desc') {
        tasks.sort((a, b) => b.text.localeCompare(a.text));
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
    render();
}

document.getElementById('addTaskBtn').onclick = addTask;
searchInput.addEventListener('input', debounce(searchTasks, 300));
sortSelect.addEventListener('change', sortTasks);
statusFilterSelect.addEventListener('change', filterByStatus);

render();