import { cn } from "../../lib/utils";

export function Field({ label, children, className }) {
  return (
    <label className={cn("field", className)}>
      <span>{label}</span>
      {children}
    </label>
  );
}
