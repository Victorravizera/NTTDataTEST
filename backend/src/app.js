import express from "express";
import tasksRouter from "./routes/tasks.js";

/**
 * app.js = "cérebro" da API.
 *
 * Separar app e server facilita o teste:
 * - app.js monta rotas e middlewares
 * - server.js só abre a porta (listen)
 * Nos testes importamos o app sem subir porta de verdade.
 */
export function createApp() {
  const app = express();

  // Middleware: lê o body JSON e coloca em req.body
  app.use(express.json());

  // Healthcheck simples — útil em deploy e em smoke test
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Todas as rotas de tarefas ficam em /tasks
  app.use("/tasks", tasksRouter);

  // Rota não encontrada (cai aqui se nenhuma rota bateu)
  app.use((_req, res) => {
    res.status(404).json({ error: "rota não encontrada" });
  });

  return app;
}
