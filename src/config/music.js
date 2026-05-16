export const markColors = [
  { id: "red", label: "Красный", value: "#ff453a", soft: "rgba(255, 69, 58, 0.13)" },
  { id: "teal", label: "Бирюзовый", value: "#30d5c8", soft: "rgba(48, 213, 200, 0.12)" },
  { id: "green", label: "Зеленый", value: "#34c759", soft: "rgba(52, 199, 89, 0.12)" },
  { id: "amber", label: "Желтый", value: "#ffb300", soft: "rgba(255, 179, 0, 0.13)" },
  { id: "violet", label: "Фиолетовый", value: "#8e7dff", soft: "rgba(142, 125, 255, 0.14)" },
];

export const defaultFilters = {
  query: "",
  excludeTrack: "",
  excludeChannel: "",
  minPlays: 1,
  dateFrom: "",
  dateTo: "",
  markedOnly: false,
  latinOnly: false,
  sortBy: "value",
  sortDir: "desc",
};

export const MARKS_STORAGE_KEY = "ytDashboardMusicTrackMarks";
export const PAGE_SIZE = 500;
