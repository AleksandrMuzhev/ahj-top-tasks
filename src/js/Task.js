class Task {
    constructor(id, title, pinned = false) {
        this.id = id;
        this.title = title;
        this.pinned = pinned;
    }
}

module.exports = Task;