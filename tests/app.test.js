/**
 * @jest-environment jsdom
 */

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
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.save();
        this.render();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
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
        const completed = this.tasks.filter(t => t.completed).length;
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

        this.tasks.forEach(task => {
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

describe('TodoApp', () => {
    let app;
    let taskInput;
    let addBtn;
    let taskList;
    let emptyMsg;

    beforeEach(() => {
        // Setup DOM
        document.body.innerHTML = `
            <div class="container">
                <input id="taskInput">
                <button id="addBtn">Agregar</button>
                <ul id="taskList" class="task-list"></ul>
                <p id="emptyMsg">No hay tareas</p>
                <span id="totalTasks">Total: 0</span>
                <span id="completedTasks">Completadas: 0</span>
            </div>
        `;

        // Clear localStorage
        localStorage.clear();

        // Create app instance
        app = new TodoApp();
        taskInput = document.getElementById('taskInput');
        addBtn = document.getElementById('addBtn');
        taskList = document.getElementById('taskList');
        emptyMsg = document.getElementById('emptyMsg');
    });

    describe('Adding tasks', () => {
        test('debe agregar una tarea correctamente', () => {
            taskInput.value = 'Mi primera tarea';
            app.addTask();

            expect(app.tasks.length).toBe(1);
            expect(app.tasks[0].text).toBe('Mi primera tarea');
            expect(app.tasks[0].completed).toBe(false);
        });

        test('no debe agregar tareas vacías', () => {
            taskInput.value = '';
            app.addTask();
            expect(app.tasks.length).toBe(0);
        });

        test('no debe agregar tareas solo con espacios', () => {
            taskInput.value = '   ';
            app.addTask();
            expect(app.tasks.length).toBe(0);
        });

        test('debe limpiar el input después de agregar', () => {
            taskInput.value = 'Nueva tarea';
            app.addTask();
            expect(taskInput.value).toBe('');
        });

        test('debe generar un ID único para cada tarea', async () => {
            taskInput.value = 'Tarea 1';
            app.addTask();
            const id1 = app.tasks[0].id;

            // Esperar un milisegundo para garantizar IDs diferentes
            await new Promise(resolve => setTimeout(resolve, 2));

            taskInput.value = 'Tarea 2';
            app.addTask();
            const id2 = app.tasks[1].id;

            expect(id1).not.toBe(id2);
        });
    });

    describe('Deleting tasks', () => {
        test('debe eliminar una tarea existente', () => {
            app.tasks.push({ id: 1, text: 'Tarea a eliminar', completed: false });
            app.deleteTask(1);
            expect(app.tasks.length).toBe(0);
        });

        test('no debe fallar al eliminar una tarea inexistente', () => {
            app.tasks.push({ id: 1, text: 'Tarea', completed: false });
            app.deleteTask(999);
            expect(app.tasks.length).toBe(1);
        });
    });

    describe('Toggling tasks', () => {
        test('debe marcar una tarea como completada', () => {
            app.tasks.push({ id: 1, text: 'Tarea', completed: false });
            app.toggleTask(1);
            expect(app.tasks[0].completed).toBe(true);
        });

        test('debe desmarcar una tarea completada', () => {
            app.tasks.push({ id: 1, text: 'Tarea', completed: true });
            app.toggleTask(1);
            expect(app.tasks[0].completed).toBe(false);
        });

        test('no debe fallar al hacer toggle de una tarea inexistente', () => {
            app.tasks.push({ id: 1, text: 'Tarea', completed: false });
            app.toggleTask(999);
            expect(app.tasks[0].completed).toBe(false);
        });
    });

    describe('LocalStorage', () => {
        test('debe guardar tareas en localStorage', () => {
            app.tasks.push({ id: 1, text: 'Tarea guardada', completed: false });
            app.save();

            const stored = JSON.parse(localStorage.getItem('tasks'));
            expect(stored.length).toBe(1);
            expect(stored[0].text).toBe('Tarea guardada');
        });

        test('debe cargar tareas de localStorage', () => {
            const data = [{ id: 1, text: 'Tarea cargada', completed: false }];
            localStorage.setItem('tasks', JSON.stringify(data));

            const newApp = new TodoApp();
            expect(newApp.tasks.length).toBe(1);
            expect(newApp.tasks[0].text).toBe('Tarea cargada');
        });

        test('debe devolver array vacío si localStorage está vacío', () => {
            const newApp = new TodoApp();
            expect(newApp.tasks).toEqual([]);
        });
    });

    describe('Rendering', () => {
        test('debe mostrar mensaje cuando no hay tareas', () => {
            app.tasks = [];
            app.render();
            expect(emptyMsg.style.display).not.toBe('none');
        });

        test('debe ocultar mensaje cuando hay tareas', () => {
            app.tasks.push({ id: 1, text: 'Tarea', completed: false });
            app.render();
            expect(emptyMsg.style.display).toBe('none');
        });

        test('debe renderizar todas las tareas en el DOM', () => {
            app.tasks.push({ id: 1, text: 'Tarea 1', completed: false });
            app.tasks.push({ id: 2, text: 'Tarea 2', completed: false });
            app.render();

            const items = taskList.querySelectorAll('.task-item');
            expect(items.length).toBe(2);
        });
    });

    describe('Stats', () => {
        test('debe mostrar el total correcto de tareas', () => {
            app.tasks.push({ id: 1, text: 'Tarea 1', completed: false });
            app.tasks.push({ id: 2, text: 'Tarea 2', completed: true });
            app.updateStats();

            expect(document.getElementById('totalTasks').textContent).toBe('Total: 2');
        });

        test('debe contar correctamente tareas completadas', () => {
            app.tasks.push({ id: 1, text: 'Tarea 1', completed: false });
            app.tasks.push({ id: 2, text: 'Tarea 2', completed: true });
            app.updateStats();

            expect(document.getElementById('completedTasks').textContent).toBe('Completadas: 1');
        });
    });

    describe('Security', () => {
        test('debe escapar HTML en el contenido de tareas', () => {
            const result = app.escapeHtml('<script>alert("XSS")</script>');
            expect(result).not.toContain('<script>');
            expect(result).toContain('&lt;');
        });
    });
});
