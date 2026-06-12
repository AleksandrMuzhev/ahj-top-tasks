const TaskManager = require('./TaskManager');

class App {
    constructor() {
        this.taskManager = new TaskManager();
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
    }

    bindEvents() {
        const input = document.getElementById('task-input');
        const errorDiv = document.getElementById('error-message');

        const addTask = () => {
            errorDiv.textContent = '';
            try {
                this.taskManager.addTask(input.value);
                input.value = '';
                this.taskManager.setFilter('');
                this.render();
            } catch (err) {
                errorDiv.textContent = err.message;
            }
        };

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        input.addEventListener('input', (e) => {
            this.taskManager.setFilter(e.target.value);
            this.render();
        });
    }

    render() {
        this.renderPinned();
        this.renderAll();
        this.updateCounts();
    }

    renderPinned() {
        const container = document.getElementById('pinned-list');
        const pinnedTasks = this.taskManager.getPinnedTasks();

        if (pinnedTasks.length === 0) {
            container.innerHTML = '<div class="empty-message">Нет закреплённых задач</div>';
            return;
        }

        container.innerHTML = '';
        pinnedTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            container.append(taskElement);
        });
    }

    renderAll() {
        const container = document.getElementById('all-list');
        const allTasks = this.taskManager.getAllTasks();

        if (allTasks.length === 0) {
            const filterText = this.taskManager.filterText;
            if (filterText && filterText.trim() !== '') {
                container.innerHTML = '<div class="empty-message">Нет задач, удовлетворяющих фильтру</div>';
            } else {
                container.innerHTML = '<div class="empty-message">Нет задач</div>';
            }
            return;
        }

        container.innerHTML = '';
        allTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            container.append(taskElement);
        });
    }

    createTaskElement(task) {
        const div = document.createElement('div');
        div.className = 'task-item';

        const titleSpan = document.createElement('span');
        titleSpan.className = 'task-title';
        titleSpan.textContent = task.title;

        const pinBtn = document.createElement('button');
        pinBtn.className = 'pin-btn';
        if (task.pinned) pinBtn.classList.add('pinned');

        pinBtn.addEventListener('click', () => {
            this.taskManager.togglePin(task.id);
            this.render();
        });

        div.append(titleSpan, pinBtn);
        return div;
    }

    updateCounts() {
        const pinnedCount = document.getElementById('pinned-count');
        const allCount = document.getElementById('all-count');

        if (pinnedCount) pinnedCount.textContent = this.taskManager.getPinnedTasks().length;
        if (allCount) allCount.textContent = this.taskManager.getAllTasks().length;
    }
}

module.exports = App;