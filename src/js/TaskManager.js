const Task = require('./Task');

class TaskManager {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
        this.filterText = '';
    }

    addTask(title) {
        if (!title || title.trim() === '') {
            throw new Error('Название задачи не может быть пустым');
        }

        const trimmedTitle = title.trim();
        const exists = this.tasks.some(task => task.title === trimmedTitle);
        if (exists) {
            throw new Error('Такая задача уже существует');
        }

        const task = new Task(this.nextId++, trimmedTitle, false);
        this.tasks.push(task);
        return task;
    }

    togglePin(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.pinned = !task.pinned;
        }
        return task;
    }

    getPinnedTasks() {
        return this.tasks.filter(task => task.pinned === true);
    }

    getAllTasks() {
        // Все незакреплённые задачи
        let filtered = this.tasks.filter(task => !task.pinned);

        // Применяем фильтр только если есть текст
        if (this.filterText && this.filterText.trim() !== '') {
            const filterLower = this.filterText.toLowerCase().trim();
            filtered = filtered.filter(task =>
                task.title.toLowerCase().startsWith(filterLower)
            );
        }

        return filtered;
    }

    setFilter(text) {
        this.filterText = text || '';
    }

    getAllTasksRaw() {
        return [...this.tasks];
    }
}

module.exports = TaskManager;