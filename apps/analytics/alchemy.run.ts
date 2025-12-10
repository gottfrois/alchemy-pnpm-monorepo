import alchemy from "alchemy";
import { Worker } from "alchemy/cloudflare";
import path from "node:path";
import type { Scope } from "alchemy";
import { FileSystemStateStore } from "alchemy/state";

const stateStore = (scope: Scope) =>
  new FileSystemStateStore(scope, { rootDir: ".alchemy/state.json" });

const app = await alchemy("analytics", {
  password: process.env.SECRET_PASSPHRASE,
  stateStore: stateStore,
});

export const analytics = await Worker("worker", {
  entrypoint: path.join(import.meta.dirname, "src", "index.ts"),
  bindings: {
    API_KEY: alchemy.secret.env.API_KEY,
  },
});

if (import.meta.main) {
  console.log({ url: analytics.url });
}

await app.finalize();
