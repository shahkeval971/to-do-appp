const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

const saved = localStorage.getItem('tasks');
const tasks = saved ? JSON.parse(saved) : [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function createTaskNode(task) {
  const taskNode = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.addEventListener('change', () => {
    task.completed = checkbox.checked;
    textSpan.style.textDecoration = task.completed ? 'line-through' : 'none';
    saveTasks();
  });

  const textSpan = document.createElement('span');
  textSpan.textContent = task.text;
  textSpan.style.margin = '0 8px';
  textSpan.style.textDecoration = task.completed ? 'line-through' : 'none';
  textSpan.addEventListener('dblclick', () => {
    const newText = prompt('Edit task:', task.text);
    if (newText !== null) {
      task.text = newText;
      textSpan.textContent = newText;
      saveTasks();
    }
  });

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => {
    tasks.splice(tasks.indexOf(task), 1);
    renderTasks();
    saveTasks();
  });

  taskNode.appendChild(checkbox);
  taskNode.appendChild(textSpan);
  taskNode.appendChild(deleteButton);
  return taskNode;
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task) => {
    taskList.appendChild(createTaskNode(task));
  });
}

addTaskButton.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });
  taskInput.value = '';
  renderTasks();
  saveTasks();
});



renderTasks();

function addtask() {
  const text = taskInput.value.trim();
  if (!text) return;
  //push new task object
    tasks.push({ text, completed: false });
    taskInput.value = '';
    renderTasks();
    saveTasks();
}
addTaskButton.addEventListener('click', addtask);
renderTasks();
