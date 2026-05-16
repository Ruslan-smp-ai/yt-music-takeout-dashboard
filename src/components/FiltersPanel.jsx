import { ArrowUpDown, RotateCcw } from "lucide-react";
import { Button } from "./ui/Button";
import { Field } from "./ui/Field";

export function FiltersPanel({ filters, updateFilter, resetFilters, t }) {
  return (
    <section className="filters-card">
      <div className="filters-row filters-row-text">
        <Field label={t.filters.search}>
          <textarea
            value={filters.query}
            onChange={(event) => updateFilter("query", event.target.value)}
            rows={2}
            placeholder={t.filters.searchPlaceholder}
          />
        </Field>
        <Field label={t.filters.excludeTrack}>
          <textarea
            value={filters.excludeTrack}
            onChange={(event) => updateFilter("excludeTrack", event.target.value)}
            rows={2}
            placeholder={t.filters.excludeTrackPlaceholder}
          />
        </Field>
        <Field label={t.filters.excludeChannel}>
          <textarea
            value={filters.excludeChannel}
            onChange={(event) => updateFilter("excludeChannel", event.target.value)}
            rows={2}
            placeholder={t.filters.excludeChannelPlaceholder}
          />
        </Field>
      </div>

      <div className="filters-row filters-row-controls">
        <Field label={t.filters.minPlays}>
          <input value={filters.minPlays} onChange={(event) => updateFilter("minPlays", event.target.value)} type="number" min="0" step="1" />
        </Field>
        <Field label={t.filters.lastSeenFrom}>
          <input value={filters.dateFrom} onChange={(event) => updateFilter("dateFrom", event.target.value)} type="date" />
        </Field>
        <Field label={t.filters.lastSeenTo}>
          <input value={filters.dateTo} onChange={(event) => updateFilter("dateTo", event.target.value)} type="date" />
        </Field>
        <Field label={t.filters.sortBy}>
          <select value={filters.sortBy} onChange={(event) => updateFilter("sortBy", event.target.value)}>
            <option value="value">{t.filters.sortValue}</option>
            <option value="lastSeen">{t.filters.sortLastSeen}</option>
            <option value="firstSeen">{t.filters.sortFirstSeen}</option>
            <option value="label">{t.filters.sortTitle}</option>
            <option value="channel">{t.filters.sortChannel}</option>
          </select>
        </Field>
        <Button onClick={() => updateFilter("sortDir", filters.sortDir === "asc" ? "desc" : "asc")}>
          <ArrowUpDown /> {filters.sortDir === "asc" ? t.filters.asc : t.filters.desc}
        </Button>
        <Button variant="secondary" onClick={resetFilters}>
          <RotateCcw /> {t.filters.reset}
        </Button>
      </div>
    </section>
  );
}
