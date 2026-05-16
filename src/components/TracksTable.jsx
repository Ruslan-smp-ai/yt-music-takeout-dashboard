import { ChevronsDown, ExternalLink } from "lucide-react";
import { PAGE_SIZE } from "../config/music";
import { formatDate, fullNumber } from "../lib/format";
import { cn } from "../lib/utils";
import { interpolate } from "../i18n/translations";
import { Button } from "./ui/Button";

export function TracksTable({ tracks, totalCount, visibleLimit, increaseLimit, marks, markStyle, toggleMark, openTrack, setSort, sortLabel, locale, t }) {
  return (
    <section className="table-card">
      <table>
        <thead>
          <tr>
            <th>
              <button onClick={() => setSort("label")} type="button">
                {t.table.track}
                {sortLabel("label")}
              </button>
            </th>
            <th>
              <button onClick={() => setSort("channel")} type="button">
                {t.table.channel}
                {sortLabel("channel")}
              </button>
            </th>
            <th>
              <button onClick={() => setSort("value")} type="button">
                {t.table.plays}
                {sortLabel("value")}
              </button>
            </th>
            <th>
              <button onClick={() => setSort("firstSeen")} type="button">
                {t.table.firstSeen}
                {sortLabel("firstSeen")}
              </button>
            </th>
            <th>
              <button onClick={() => setSort("lastSeen")} type="button">
                {t.table.lastSeen}
                {sortLabel("lastSeen")}
              </button>
            </th>
            <th />
          </tr>
        </thead>
        <tbody>
          {tracks.map((item) => (
            <tr
              key={item.id}
              className={cn(marks[item.id] && "marked")}
              style={markStyle(item)}
              onClick={() => toggleMark(item)}
              onDoubleClick={() => openTrack(item)}
            >
              <td>
                <strong>{item.title}</strong>
                <span>{item.url}</span>
              </td>
              <td>{item.channel}</td>
              <td>{fullNumber(item.value, locale)}</td>
              <td>{formatDate(item.firstSeen, { locale, empty: t.app.noData })}</td>
              <td>{formatDate(item.lastSeen, { locale, withTime: true, empty: t.app.noData })}</td>
              <td>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={(event) => {
                    event.stopPropagation();
                    openTrack(item);
                  }}
                  title={t.table.open}
                >
                  <ExternalLink />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="table-footer">
        <span>
          {interpolate(t.table.shown, { shown: fullNumber(tracks.length, locale), total: fullNumber(totalCount, locale) })}
        </span>
        {totalCount > visibleLimit && (
          <Button onClick={increaseLimit}>
            <ChevronsDown /> {interpolate(t.table.showMore, { count: fullNumber(PAGE_SIZE, locale) })}
          </Button>
        )}
      </div>
    </section>
  );
}
