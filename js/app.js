class TodoApp {
  constructor() {
    this.tasks = this.loadTasks();
    this.taskInput = document.getElementById('taskInput');
    this.addBtn = document.getElementById('addBtn');
    this.taskList = document.getElementById('taskList');
    this.emptyMsg = document.getElementById('emptyMsg');
    this.totalTasksSpan = document.getElementById('totalTasks');
    this.completedTasksSpan = document.getElementById('completedTasks');

    this.addBtn.addEventListener('click', () => this.addTask());
    this.taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.addTask();
    });

    this.render();
  }

  loadTasks() {
    try {
      const data = localStorage.getItem('tasks');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  }

  addTask() {
    const text = this.taskInput.value.trim();
    if (text === '') return;

    this.tasks.push({
      id: Date.now(),
      text,
      completed: false,
    });

    this.taskInput.value = '';
    this.save();
    this.render();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.save();
    this.render();
  }

  toggleTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
      this.render();
    }
  }

  save() {
    try {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }

  updateStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((t) => t.completed).length;
    this.totalTasksSpan.textContent = `Total: ${total}`;
    this.completedTasksSpan.textContent = `Completadas: ${completed}`;
  }

  render() {
    this.taskList.innerHTML = '';
    this.updateStats();

    if (this.tasks.length === 0) {
      this.emptyMsg.style.display = 'block';
      return;
    }

    this.emptyMsg.style.display = 'none';

    this.tasks.forEach((task) => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;

      li.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''} 
                       onchange="app.toggleTask(${task.id})">
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="delete-btn" onclick="app.deleteTask(${task.id})">
                    Eliminar
                </button>
            `;

      this.taskList.appendChild(li);
    });
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TodoApp };
}

// eslint-disable-next-line no-unused-vars
const app = new TodoApp();
