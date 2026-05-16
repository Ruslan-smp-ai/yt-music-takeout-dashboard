import { formatDate, fullNumber } from "../lib/format";
import { interpolate, languages } from "../i18n/translations";

export function PageHeader({ filteredCount, totalCount, dateRange, languageId, setLanguageId, locale, t }) {
  const from = formatDate(dateRange.min, { locale, empty: t.app.noData });
  const to = formatDate(dateRange.max, { locale, empty: t.app.noData });

  return (
    <header className="page-header">
      <div>
        <h1>{t.app.title}</h1>
        <p>
          {interpolate(t.app.filteredCount, {
            filtered: fullNumber(filteredCount, locale),
            total: fullNumber(totalCount, locale),
          })}{" "}
          · {interpolate(t.app.historyRange, { from, to })}
        </p>
      </div>
      <div className="language-switcher" aria-label="Interface language">
        {languages.map((language) => (
          <button
            key={language.id}
            className={language.id === languageId ? "active" : ""}
            type="button"
            title={language.name}
            onClick={() => setLanguageId(language.id)}
          >
            {language.label}
          </button>
        ))}
      </div>
    </header>
  );
}
