import { createApiServer } from "./server.js";

const port = Number(process.env.API_PORT ?? 3001);
const server = createApiServer();

server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`TRUTH//PRINT API listening on http://127.0.0.1:${port}\n`);
});
