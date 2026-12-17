import { Router } from "express";
import {
  createTask,
  deleteTask,
  findTaskById,
  listTasks,
  updateTask,
} from "../store/tasksStore.js";

/**
 * Router = um "mini-app" só para as rotas de /tasks.
 * Depois montamos ele em app.js com: app.use("/tasks", tasksRouter)
 */
const tasksRouter = Router();

/**
 * GET /tasks
 * Lista todas as tarefas.
 * Resposta: 200 + array JSON
 */
tasksRouter.get("/", (_req, res) => {
  res.status(200).json(listTasks());
});

/**
 * GET /tasks/:id
 * Busca uma tarefa pelo id da URL.
 * Ex.: GET /tasks/3  →  req.params.id === "3"
 */
tasksRouter.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }

  const task = findTaskById(id);
  if (!task) {
    return res.status(404).json({ error: "tarefa não encontrada" });
  }

  return res.status(200).json(task);
});

/**
 * POST /tasks
 * Cria uma tarefa.
 * Body esperado: { "title": "Estudar Express", "done": false }
 *
 * Express já parseia JSON porque ligamos express.json() no app.js
 */
tasksRouter.post("/", (req, res) => {
  const { title, done } = req.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title é obrigatório" });
  }

  const task = createTask({ title, done });
  // 201 = Created (recurso novo)
  return res.status(201).json(task);
});

/**
 * PATCH /tasks/:id
 * Atualiza parcialmente (só o que vier no body).
 */
tasksRouter.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }

  const { title, done } = req.body ?? {};

  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    return res.status(400).json({ error: "title inválido" });
  }

  if (done !== undefined && typeof done !== "boolean") {
    return res.status(400).json({ error: "done deve ser boolean" });
  }

  const task = updateTask(id, { title, done });
  if (!task) {
    return res.status(404).json({ error: "tarefa não encontrada" });
  }

  return res.status(200).json(task);
});

/**
 * DELETE /tasks/:id
 * Remove a tarefa. 204 = sucesso sem corpo na resposta.
 */
tasksRouter.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }

  const removed = deleteTask(id);
  if (!removed) {
    return res.status(404).json({ error: "tarefa não encontrada" });
  }

  return res.status(204).send();
});

export default tasksRouter;
