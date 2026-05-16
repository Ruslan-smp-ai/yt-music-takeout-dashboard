import { Check, Eraser } from "lucide-react";
import { cn } from "../lib/utils";
import { fullNumber } from "../lib/format";
import { interpolate } from "../i18n/translations";
import { Button } from "./ui/Button";

export function ToolbarPanel({ colors, activeColor, setActiveColor, filters, updateFilter, markedCount, clearMarks, locale, t }) {
  return (
    <section className="toolbar-card">
      <div className="swatches" aria-label={t.toolbar.markColor}>
        {colors.map((color) => (
          <button
            key={color.id}
            className={cn("swatch", activeColor === color.id && "active")}
            style={{ "--swatch": color.value }}
            title={t.colors[color.id]}
            type="button"
            onClick={() => setActiveColor(color.id)}
          >
            {activeColor === color.id && <Check />}
          </button>
        ))}
      </div>

      <label className="checkbox-row">
        <input checked={filters.markedOnly} onChange={(event) => updateFilter("markedOnly", event.target.checked)} type="checkbox" />
        {t.toolbar.markedOnly}
      </label>
      <label className="checkbox-row">
        <input checked={filters.latinOnly} onChange={(event) => updateFilter("latinOnly", event.target.checked)} type="checkbox" />
        {t.toolbar.latinOnly}
      </label>
      <span className="muted">{interpolate(t.toolbar.markedCount, { count: fullNumber(markedCount, locale) })}</span>
      <Button variant="secondary" onClick={clearMarks}>
        <Eraser /> {t.toolbar.clearMarks}
      </Button>
    </section>
  );
}
