import { Brain, Sparkles, Wand2 } from "lucide-react";
import { moodProfiles } from "../lib/musicAi";
import { Button } from "./ui/Button";
import { Field } from "./ui/Field";

export function AiPanel({
  mood,
  setMood,
  seedId,
  setSeedId,
  limit,
  setLimit,
  filteredTracks,
  recommendations,
  markRecommendations,
  openTrack,
  toggleMark,
  t,
}) {
  return (
    <section className="ai-card">
      <div className="ai-header">
        <div>
          <div className="ai-title">
            <Brain />
            <h2>{t.ai.title}</h2>
          </div>
          <p>{t.ai.description}</p>
        </div>
        <Button onClick={markRecommendations} disabled={!recommendations.length}>
          <Wand2 /> {t.ai.markRecommendations}
        </Button>
      </div>

      <div className="ai-controls">
        <Field label={t.ai.mood}>
          <select value={mood} onChange={(event) => setMood(event.target.value)}>
            {moodProfiles.map((item) => (
              <option key={item.id} value={item.id}>
                {t.moods[item.id].label} · {t.moods[item.id].hint}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t.ai.seed}>
          <select value={seedId} onChange={(event) => setSeedId(event.target.value)}>
            <option value="">{t.ai.seedAuto}</option>
            {filteredTracks.slice(0, 300).map((track) => (
              <option key={track.id} value={track.id}>
                {track.title} · {track.channel}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t.ai.limit}>
          <input value={limit} onChange={(event) => setLimit(Number(event.target.value) || 1)} type="number" min="6" max="80" step="1" />
        </Field>
      </div>

      <div className="ai-recommendations">
        {recommendations.slice(0, 12).map((track) => (
          <button key={track.id} className="ai-track" type="button" onDoubleClick={() => openTrack(track)} onClick={() => toggleMark(track)}>
            <span>
              <strong>{track.title}</strong>
              <small>{track.channel}</small>
            </span>
            <span className="ai-tags">
              {(track.aiMoods.length ? track.aiMoods : ["neutral"]).map((item) => (
                <em key={item}>{item === "neutral" ? t.ai.neutral : t.moods[item]?.label || item}</em>
              ))}
            </span>
            <span className="ai-score">
              <Sparkles /> {track.aiScore.toFixed(1)}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
