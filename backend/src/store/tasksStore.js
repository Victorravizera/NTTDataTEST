/**
 * "Banco de dados" em memória.
 *
 * Por enquanto os dados vivem só na RAM do processo Node.
 * Quando o servidor reinicia, a lista zera.
 *
 * Mais à frente você troca isto por PostgreSQL/MongoDB —
 * a ideia da rota/controller continua a mesma.
 */

let nextId = 1;
let tasks = [];

export function resetStore() {
  nextId = 1;
  tasks = [];
}

export function listTasks() {
  // Retorna uma cópia para ninguém alterar o array interno por acidente
  return [...tasks];
}

export function findTaskById(id) {
  return tasks.find((task) => task.id === id) ?? null;
}

export function createTask({ title, done = false }) {
  const task = {
    id: nextId++,
    title: title.trim(),
    done: Boolean(done),
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  return task;
}

export function updateTask(id, changes) {
  const task = findTaskById(id);
  if (!task) return null;

  if (typeof changes.title === "string") {
    task.title = changes.title.trim();
  }

  if (typeof changes.done === "boolean") {
    task.done = changes.done;
  }

  return task;
}

export function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}
