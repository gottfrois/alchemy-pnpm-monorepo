import alchemy from "alchemy";
import { D1Database, Worker } from "alchemy/cloudflare";
import path from "node:path";
import type { Scope } from "alchemy";
import { FileSystemStateStore } from "alchemy/state";

const stateStore = (scope: Scope) =>
  new FileSystemStateStore(scope, { rootDir: ".alchemy/state.json" });

const app = await alchemy("backend", {
  password: process.env.SECRET_PASSPHRASE,
  stateStore: stateStore,
});

const db = await D1Database("db");

export const backend = await Worker("worker", {
  entrypoint: path.join(import.meta.dirname, "src", "index.ts"),
  bindings: {
    db,
    API_KEY: alchemy.secret.env.API_KEY,
    key: "value",
  },
});

if (import.meta.main) {
  console.log({ url: backend.url });
}

await app.finalize();
