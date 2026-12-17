import request from "supertest";
import { createApp } from "../src/app.js";
import { resetStore } from "../src/store/tasksStore.js";

/**
 * Testes de API — o mesmo mindset de QA que você já usa no Cypress,
 * só que batendo no app Express em memória (sem browser).
 *
 * Antes de cada teste zeramos o "banco" em memória.
 */
describe("API de tarefas", () => {
  let app;

  beforeEach(() => {
    resetStore();
    app = createApp();
  });

  test("GET /health retorna ok", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("GET /tasks começa vazio", async () => {
    const res = await request(app).get("/tasks");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test("POST /tasks cria tarefa e GET /tasks/:id busca", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "Aprender Express" });

    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({
      id: 1,
      title: "Aprender Express",
      done: false,
    });
    expect(created.body.createdAt).toBeDefined();

    const found = await request(app).get(`/tasks/${created.body.id}`);
    expect(found.status).toBe(200);
    expect(found.body.title).toBe("Aprender Express");
  });

  test("POST /tasks sem title retorna 400", async () => {
    const res = await request(app).post("/tasks").send({});

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/title/i);
  });

  test("PATCH /tasks/:id atualiza done", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "Escrever teste" });

    const updated = await request(app)
      .patch(`/tasks/${created.body.id}`)
      .send({ done: true });

    expect(updated.status).toBe(200);
    expect(updated.body.done).toBe(true);
  });

  test("DELETE /tasks/:id remove e depois retorna 404", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "Apagar depois" });

    const deleted = await request(app).delete(`/tasks/${created.body.id}`);
    expect(deleted.status).toBe(204);

    const missing = await request(app).get(`/tasks/${created.body.id}`);
    expect(missing.status).toBe(404);
  });

  test("GET /tasks/999 retorna 404", async () => {
    const res = await request(app).get("/tasks/999");
    expect(res.status).toBe(404);
  });
});
