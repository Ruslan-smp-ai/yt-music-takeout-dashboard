export const moodProfiles = [
  { id: "auto", terms: [] },
  {
    id: "focus",
    terms: ["lofi", "ambient", "instrumental", "study", "calm", "slow", "soft", "dream", "sleep", "rain", "piano", "jazz", "chill"],
  },
  {
    id: "energy",
    terms: ["rock", "fire", "speed", "dance", "party", "rage", "drift", "boost", "power", "hard", "punk", "break", "run", "fast"],
  },
  {
    id: "dark",
    terms: ["sad", "pain", "night", "dead", "death", "dark", "black", "ghost", "doom", "alone", "cry", "blood", "shadow", "грязь"],
  },
  {
    id: "nostalgia",
    terms: ["old", "memory", "summer", "retro", "dream", "home", "youth", "again", "remember", "forever", "back"],
  },
  {
    id: "chaos",
    terms: ["noise", "glitch", "weird", "chaos", "breakcore", "hyper", "mashup", "remix", "edit", "phonk", "trap", "bass"],
  },
];

function tokenize(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]+/gu, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 2);
}

function uniqueTokens(track) {
  return new Set([...tokenize(track.title), ...tokenize(track.channel)]);
}

function overlapScore(a, b) {
  if (!a.size || !b.size) return 0;
  let matches = 0;
  for (const token of a) {
    if (b.has(token)) matches += 1;
  }
  return matches / Math.sqrt(a.size * b.size);
}

function moodScores(track) {
  const haystack = `${track.title} ${track.channel}`.toLowerCase();
  const scores = {};
  for (const mood of moodProfiles.filter((item) => item.id !== "auto")) {
    scores[mood.id] = mood.terms.reduce((score, term) => score + (haystack.includes(term) ? 1 : 0), 0);
  }
  return scores;
}

export function topMoods(track, limit = 2) {
  const scores = moodScores(track);
  return Object.entries(scores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => id);
}

function recencyWeight(track, maxDate) {
  if (!maxDate || !track.lastSeen) return 0;
  const days = Math.max(0, (maxDate.getTime() - track.lastSeen.getTime()) / 86400000);
  return Math.exp(-days / 180);
}

function preferenceScore(track, maxDate) {
  return Math.log1p(track.value) * 1.4 + recencyWeight(track, maxDate);
}

export function recommendTracks({ filteredTracks, seedTrack, moodId, limit, channelAffinity, maxTrackDate }) {
  const seedTokens = seedTrack ? uniqueTokens(seedTrack) : new Set();
  const seedMoods = seedTrack ? new Set(topMoods(seedTrack, 3)) : new Set();
  const selectedMood = moodProfiles.find((mood) => mood.id === moodId) || moodProfiles[0];
  const moodTermSet = new Set(selectedMood.terms);

  return filteredTracks
    .filter((track) => track.id !== seedTrack?.id)
    .map((track) => {
      const tokens = uniqueTokens(track);
      const moods = topMoods(track, 3);
      const haystack = `${track.title} ${track.channel}`.toLowerCase();
      const moodScore =
        moodId === "auto"
          ? 0
          : [...tokens].reduce((score, token) => score + (moodTermSet.has(token) ? 1 : 0), 0) +
            selectedMood.terms.reduce((score, term) => score + (haystack.includes(term) ? 0.8 : 0), 0);
      const seedScore = seedTrack
        ? overlapScore(seedTokens, tokens) * 5 +
          (track.channel === seedTrack.channel ? 2.2 : 0) +
          moods.filter((mood) => seedMoods.has(mood)).length * 1.4
        : 0;
      const affinity = Math.log1p(channelAffinity.get(track.channel) || 0) * 0.18;
      const score = preferenceScore(track, maxTrackDate) + seedScore + moodScore + affinity;

      return { ...track, aiScore: score, aiMoods: moods };
    })
    .sort((a, b) => b.aiScore - a.aiScore)
    .slice(0, limit);
}
