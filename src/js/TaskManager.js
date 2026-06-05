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

        const task = new Task(this.nextId++, title.trim(), false);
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
        const pinnedIds = new Set(this.getPinnedTasks().map(t => t.id));

        let filtered = this.tasks.filter(task => !pinnedIds.has(task.id));

        if (this.filterText) {
            const filterLower = this.filterText.toLowerCase();
            filtered = filtered.filter(task =>
                task.title.toLowerCase().startsWith(filterLower)
            );
        }

        return filtered;
    }

    setFilter(text) {
        this.filterText = text;
    }

    getAllTasksRaw() {
        return [...this.tasks];
    }
}

module.exports = TaskManager;