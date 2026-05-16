function splitTerms(value) {
  return value
    .toLowerCase()
    .split(";")
    .map((term) => term.trim())
    .filter(Boolean);
}

export function isLatinTrackTitle(title) {
  return /[A-Za-z]/.test(title) && /^[\x00-\x7F]+$/.test(title);
}

export function filterAndSortTracks(tracks, filters, marks) {
  const from = filters.dateFrom ? new Date(`${filters.dateFrom}T00:00:00`) : null;
  const to = filters.dateTo ? new Date(`${filters.dateTo}T23:59:59.999`) : null;
  const queryTerms = splitTerms(filters.query);
  const excludeTrackTerms = splitTerms(filters.excludeTrack);
  const excludeChannelTerms = splitTerms(filters.excludeChannel);
  const minPlays = Number(filters.minPlays) || 0;
  const dir = filters.sortDir === "asc" ? 1 : -1;

  const valueOf = (item) => {
    const values = {
      label: item.title,
      channel: item.channel,
      value: item.value,
      firstSeen: item.firstSeen?.getTime() || 0,
      lastSeen: item.lastSeen?.getTime() || 0,
    };
    return values[filters.sortBy] ?? values.value;
  };

  return tracks
    .filter((item) => {
      if (from && item.lastSeen < from) return false;
      if (to && item.lastSeen > to) return false;
      if (item.value < minPlays) return false;
      if (filters.markedOnly && !marks[item.id]) return false;
      if (filters.latinOnly && !isLatinTrackTitle(item.title)) return false;

      const title = item.title.toLowerCase();
      const channel = item.channel.toLowerCase();
      if (queryTerms.length && !queryTerms.some((term) => title.includes(term) || channel.includes(term))) return false;
      if (excludeTrackTerms.length && !excludeTrackTerms.every((term) => !title.includes(term))) return false;
      if (excludeChannelTerms.length && !excludeChannelTerms.every((term) => !channel.includes(term))) return false;
      return true;
    })
    .sort((a, b) => {
      const left = valueOf(a);
      const right = valueOf(b);
      if (typeof left === "string" || typeof right === "string") {
        return String(left).localeCompare(String(right), "ru") * dir;
      }
      return ((left > right) - (left < right)) * dir;
    });
}
