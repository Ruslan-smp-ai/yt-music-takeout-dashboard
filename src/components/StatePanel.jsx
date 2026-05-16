import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

export function StatePanel({ type = "loading", title, children }) {
  return (
    <main className="app-shell">
      <section className={cn("state-panel", type === "error" && "error")}>
        {type === "loading" && <Loader2 className="spin" />}
        <div>
          <h1>{title}</h1>
          {children}
        </div>
      </section>
    </main>
  );
}
