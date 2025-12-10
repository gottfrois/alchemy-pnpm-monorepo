import alchemy from "alchemy";
import { Vite } from "alchemy/cloudflare";
import { analytics } from "analytics/alchemy";
import { backend } from "backend/alchemy";
import type { Scope } from "alchemy";
import { FileSystemStateStore } from "alchemy/state";

const stateStore = (scope: Scope) =>
  new FileSystemStateStore(scope, { rootDir: ".alchemy/state.json" });

const app = await alchemy("frontend", {
  password: process.env.SECRET_PASSPHRASE,
  stateStore: stateStore,
});

export const frontend = await Vite("website", {
  bindings: {
    backend,
    analytics,
  },
});

console.log({
  url: frontend.url,
});

await app.finalize();
