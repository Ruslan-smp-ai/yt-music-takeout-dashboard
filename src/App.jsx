import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { AiPanel } from "./components/AiPanel";
import { FiltersPanel } from "./components/FiltersPanel";
import { PageHeader } from "./components/PageHeader";
import { StatePanel } from "./components/StatePanel";
import { ToolbarPanel } from "./components/ToolbarPanel";
import { TracksTable } from "./components/TracksTable";
import { defaultFilters, markColors, MARKS_STORAGE_KEY, PAGE_SIZE } from "./config/music";
import { buildTrackStats, fetchTakeoutText, HISTORY_FILE, parseWatchHistory } from "./data/takeout";
import { filterAndSortTracks } from "./features/music/filterTracks";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import { getLanguage, translations } from "./i18n/translations";
import { recommendTracks } from "./lib/musicAi";

export function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tracks, setTracks] = useState([]);
  const [dateRange, setDateRange] = useState({ min: null, max: null });
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [filters, setFilters] = useState(defaultFilters);
  const [aiMood, setAiMood] = useState("auto");
  const [aiSeedId, setAiSeedId] = useState("");
  const [aiLimit, setAiLimit] = useState(24);
  const [activeMarkColor, setActiveMarkColor] = useState("red");
  const [marks, setMarks] = useLocalStorageState(MARKS_STORAGE_KEY, {});
  const [languageId, setLanguageId] = useLocalStorageState("ytDashboardLanguage", "uk");
  const deferredFilters = useDeferredValue(filters);
  const language = getLanguage(languageId);
  const t = translations[language.id];

  useEffect(() => {
    document.documentElement.lang = language.id;
  }, [language.id]);

  useEffect(() => {
    let mounted = true;

    fetchTakeoutText(HISTORY_FILE)
      .then((html) => {
        if (!mounted) return;

        const entries = parseWatchHistory(html);
        const musicTracks = buildTrackStats(entries);
        const dates = entries.map((entry) => entry.date).filter(Boolean);

        setTracks(musicTracks);
        setDateRange({
          min: dates.length ? new Date(Math.min(...dates)) : null,
          max: dates.length ? new Date(Math.max(...dates)) : null,
        });
      })
      .catch((err) => setError(`${err.message}. ${t.app.errorHelp}`))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [deferredFilters]);

  const filteredTracks = useMemo(() => filterAndSortTracks(tracks, deferredFilters, marks), [tracks, deferredFilters, marks]);
  const visibleTracks = filteredTracks.slice(0, visibleLimit);
  const markedCount = tracks.filter((item) => marks[item.id]).length;

  const maxTrackDate = useMemo(() => {
    const dates = tracks.map((track) => track.lastSeen).filter(Boolean);
    return dates.length ? new Date(Math.max(...dates)) : null;
  }, [tracks]);

  const channelAffinity = useMemo(() => {
    const map = new Map();
    for (const track of tracks) {
      map.set(track.channel, (map.get(track.channel) || 0) + track.value);
    }
    return map;
  }, [tracks]);

  const aiSeedTrack = useMemo(
    () => tracks.find((track) => track.id === aiSeedId) || filteredTracks[0] || null,
    [aiSeedId, tracks, filteredTracks],
  );

  const aiRecommendations = useMemo(
    () =>
      recommendTracks({
        filteredTracks,
        seedTrack: aiSeedTrack,
        moodId: aiMood,
        limit: aiLimit,
        channelAffinity,
        maxTrackDate,
      }),
    [filteredTracks, aiSeedTrack, aiMood, aiLimit, channelAffinity, maxTrackDate],
  );

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setFilters(defaultFilters);
  }

  function setSort(sortBy) {
    setFilters((current) => ({
      ...current,
      sortBy,
      sortDir: current.sortBy === sortBy ? (current.sortDir === "asc" ? "desc" : "asc") : sortBy === "label" ? "asc" : "desc",
    }));
  }

  function sortLabel(sortBy) {
    if (filters.sortBy !== sortBy) return "";
    return filters.sortDir === "asc" ? " ↑" : " ↓";
  }

  function markStyle(item) {
    const color = markColors.find((mark) => mark.id === marks[item.id]);
    return color ? { "--mark": color.value, "--mark-soft": color.soft } : undefined;
  }

  function toggleMark(item) {
    setMarks((current) => {
      const next = { ...current };
      if (next[item.id] === activeMarkColor) delete next[item.id];
      else next[item.id] = activeMarkColor;
      return next;
    });
  }

  function openTrack(item) {
    if (item.url) window.open(item.url, "yt_dashboard_music_track");
  }

  function markRecommendations() {
    setMarks((current) => {
      const next = { ...current };
      for (const track of aiRecommendations) {
        next[track.id] = activeMarkColor;
      }
      return next;
    });
  }

  if (loading) {
    return (
      <StatePanel title={t.app.loadingTitle}>
        <p>{t.app.loadingText}</p>
      </StatePanel>
    );
  }

  if (error) {
    return (
      <StatePanel type="error" title={t.app.errorTitle}>
        <p>{error}</p>
      </StatePanel>
    );
  }

  return (
    <main className="app-shell">
      <PageHeader
        filteredCount={filteredTracks.length}
        totalCount={tracks.length}
        dateRange={dateRange}
        languageId={language.id}
        setLanguageId={setLanguageId}
        locale={language.locale}
        t={t}
      />
      <FiltersPanel filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} t={t} />
      <ToolbarPanel
        colors={markColors}
        activeColor={activeMarkColor}
        setActiveColor={setActiveMarkColor}
        filters={filters}
        updateFilter={updateFilter}
        markedCount={markedCount}
        clearMarks={() => setMarks({})}
        locale={language.locale}
        t={t}
      />
      <AiPanel
        mood={aiMood}
        setMood={setAiMood}
        seedId={aiSeedId}
        setSeedId={setAiSeedId}
        limit={aiLimit}
        setLimit={setAiLimit}
        filteredTracks={filteredTracks}
        recommendations={aiRecommendations}
        markRecommendations={markRecommendations}
        openTrack={openTrack}
        toggleMark={toggleMark}
        t={t}
      />
      <TracksTable
        tracks={visibleTracks}
        totalCount={filteredTracks.length}
        visibleLimit={visibleLimit}
        increaseLimit={() => setVisibleLimit((value) => value + PAGE_SIZE)}
        marks={marks}
        markStyle={markStyle}
        toggleMark={toggleMark}
        openTrack={openTrack}
        setSort={setSort}
        sortLabel={sortLabel}
        locale={language.locale}
        t={t}
      />
    </main>
  );
}
