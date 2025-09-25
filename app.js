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
  sortTasksByOrder() {
    this.tasks.sort((task1, task2) => task1.order - task2.order);
  },
};

const newTask = {
  tasks: [
    {
      id: 1,
      name: "тест",
      description: "описание",
      order: 0,
    },
  ],
};

newTask.addTask = ToDoList.addTask.bind(newTask);
newTask.delTaskById = ToDoList.delTaskById.bind(newTask);
newTask.updateNameorderById = ToDoList.updateNameorderById.bind(newTask);
newTask.sortTasksByOrder = ToDoList.sortTasksByOrder.bind(newTask);
