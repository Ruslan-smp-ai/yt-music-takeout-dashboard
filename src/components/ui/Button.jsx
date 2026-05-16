import { cn } from "../../lib/utils";

export function Button({ className, variant = "default", size = "default", ...props }) {
  return <button className={cn("btn", `btn-${variant}`, `btn-${size}`, className)} {...props} />;
}
