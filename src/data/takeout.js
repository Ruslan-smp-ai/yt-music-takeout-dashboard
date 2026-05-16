export const HISTORY_FILE = {
  label: "Watch history",
  path: "история/история-просмотров.html",
};

const MONTHS = {
  jan: 0,
  january: 0,
  янв: 0,
  января: 0,
  feb: 1,
  february: 1,
  фев: 1,
  февраля: 1,
  mar: 2,
  march: 2,
  мар: 2,
  марта: 2,
  apr: 3,
  april: 3,
  апр: 3,
  апреля: 3,
  may: 4,
  май: 4,
  мая: 4,
  jun: 5,
  june: 5,
  июн: 5,
  июня: 5,
  jul: 6,
  july: 6,
  июл: 6,
  июля: 6,
  aug: 7,
  august: 7,
  авг: 7,
  августа: 7,
  sep: 8,
  sept: 8,
  september: 8,
  сен: 8,
  сент: 8,
  сентября: 8,
  oct: 9,
  october: 9,
  окт: 9,
  октября: 9,
  nov: 10,
  november: 10,
  ноя: 10,
  нояб: 10,
  ноября: 10,
  dec: 11,
  december: 11,
  дек: 11,
  декабря: 11,
};

const htmlDecoder = document.createElement("textarea");

function encodePath(path) {
  return path
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

export async function fetchTakeoutText(file = HISTORY_FILE) {
  const response = await fetch(encodePath(file.path), { cache: "no-store" });
  if (!response.ok) throw new Error(`${file.label}: ${response.status} ${response.statusText}`);
  return response.text();
}

function decodeHTML(value = "") {
  htmlDecoder.innerHTML = value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/&emsp;/gi, " ")
    .replace(/&nbsp;/gi, " ");
  return htmlDecoder.value.replace(/<[^>]*>/g, "").replace(/\s+\n/g, "\n").trim();
}

function parseTakeoutDate(text = "") {
  const normalized = decodeHTML(text).replace(/\u202f|\u00a0/g, " ");
  const dayFirst = normalized.match(/(\d{1,2})\s+([\p{L}.]+)\s+(\d{4}).*?(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/iu);
  const monthFirst = normalized.match(/([\p{L}.]+)\s+(\d{1,2}),?\s+(\d{4}).*?(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/iu);
  const match = dayFirst || monthFirst;
  if (!match) return null;

  const day = Number(dayFirst ? match[1] : match[2]);
  const rawMonth = (dayFirst ? match[2] : match[1]).toLowerCase().replace(/\.$/, "");
  const year = Number(match[3]);
  let hour = Number(match[4]);
  const ampm = match[7]?.toUpperCase();
  const month = MONTHS[rawMonth];
  if (month === undefined) return null;
  if (ampm === "PM" && hour < 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;

  return new Date(year, month, day, hour, Number(match[5]), Number(match[6] || 0));
}

export function parseWatchHistory(html) {
  const entries = [];
  const blocks = html.match(/<div class="outer-cell[\s\S]*?<\/div><\/div><\/div>/g) || [];

  for (const block of blocks) {
    const productMatch = block.match(/<p class="mdl-typography--title">([\s\S]*?)<br\s*\/?>/i);
    const contentMatch = block.match(/<div class="content-cell mdl-cell mdl-cell--6-col mdl-typography--body-1">([\s\S]*?)<\/div>/i);
    if (!contentMatch) continue;

    const product = decodeHTML(productMatch?.[1] || "YouTube");
    const contentHtml = contentMatch[1];
    const links = Array.from(contentHtml.matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/gi)).map((match) => ({
      url: match[1],
      title: decodeHTML(match[2]),
    }));
    const date = parseTakeoutDate(decodeHTML(contentHtml));
    if (!links.length || !date) continue;

    entries.push({
      product,
      title: links[0]?.title || "Untitled",
      url: links[0]?.url || "",
      channel: links[1]?.title || "Unknown channel",
      date,
    });
  }

  return entries;
}

function isMusicView(item) {
  const product = item.product.toLowerCase();
  return product.includes("music") || product.includes("музык") || item.url.includes("music.youtube.com");
}

export function buildTrackStats(entries) {
  const tracks = new Map();

  for (const item of entries.filter(isMusicView)) {
    const id = item.url || `${item.title}::${item.channel}`;
    const current =
      tracks.get(id) ||
      {
        id,
        title: item.title,
        channel: item.channel,
        url: item.url,
        value: 0,
        firstSeen: item.date,
        lastSeen: item.date,
      };

    current.value += 1;
    if (item.date < current.firstSeen) current.firstSeen = item.date;
    if (item.date > current.lastSeen) current.lastSeen = item.date;
    tracks.set(id, current);
  }

  return Array.from(tracks.values()).sort((a, b) => b.value - a.value || b.lastSeen - a.lastSeen);
}
