import { createApp } from "./app.js";

const PORT = process.env.PORT || 3000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`API de tarefas rodando em http://localhost:${PORT}`);
  console.log("Experimente: GET /health  e  GET /tasks");
});
