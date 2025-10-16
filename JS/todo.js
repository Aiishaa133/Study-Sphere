document.addEventListener('DOMContentLoaded', () => {

  const $id = (...ids) => ids.map(i => document.getElementById(i)).find(Boolean) || null;

  const taskInput = $id('task-input', 'todo-input');
  const addBtn = $id('add-task-btn', 'add-todo-btn', 'addBtn');
  const taskList = $id('task-list', 'todo-list');

  if (!taskInput || !addBtn || !taskList) return;

  const STORAGE_KEY = 'studentHubTasks_v1';
  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  // Render tasks to DOM
  function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(t => {
      const li = document.createElement('li');
      li.className = t.completed ? 'completed' : '';
      li.dataset.id = t.id;

      // structure: <span class="text">..</span> <button class="delete-btn">Remove</button>
      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = t.text;

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.type = 'button';
      del.title = 'Delete';
      del.textContent = 'Remove';


      li.addEventListener('click', () => toggleComplete(t.id));

      // delete handler
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTask(t.id);
      });

      li.appendChild(span);
      li.appendChild(del);
      taskList.appendChild(li);
    });
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function addTaskFromInput() {
    const text = taskInput.value.trim();
    if (!text) return;
    const newTask = { id: Date.now().toString(), text, completed: false };
    tasks.push(newTask);
    save();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
  }

  function toggleComplete(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    save();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    save();
    renderTasks();
  }

  // events
  addBtn.addEventListener('click', addTaskFromInput);
  taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTaskFromInput();
  });

  // initial render
  renderTasks();
});


