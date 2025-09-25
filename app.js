"use strict";

const ToDoList = {
  tasks: [{ name: "Помыть посуду", id: 1, order: 1 }],
  addTask(name, id, order) {
    this.tasks.push({ name, id, order });
  },
  delTaskById(id) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  },
  updateNameorderById(name, id, order) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index !== -1) {
      const task = this.tasks[index];
      task.name = name;
      task.order = order;
    }
  },
  sortTasksByorder() {
    this.tasks.sort((task1, task2) => task1.order - task2.order);
  },
};

