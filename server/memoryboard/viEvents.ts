// Vi at Silverstone highlights, hand-picked from the monthly activity calendar
// (full source: data/vi/YYYY-MM.csv). Refresh monthly; days with no entry get
// no card. Within a day, list events in PRIORITY order (most special first) —
// the card shows the top two, re-sorted by time.
//
// Picking rules: include concerts, talks, holiday meals/parties, one-off games
// and outings. Skip weekly routines (fitness, bridge, mahjong, bingo...),
// shopping runs, lab draws and clinic visits.

export type ViEvent = {
  time: string;      // as shown on the board, e.g. "3:30pm"
  sort: number;      // 24h HHMM, for time ordering
  name: string;      // short title
  room?: string;     // omitted for outings
  signUp?: boolean;  // reservation required
};

export const VI_EVENTS: Record<string, ViEvent[]> = {
  "2026-12-10": [{ time: "3pm", sort: 1500, name: "ViTones holiday show", room: "Rawhide Room", signUp: true }],
  "2026-12-11": [
    { time: "5pm", sort: 1700, name: "Chanukah lighting", room: "Living Room" },
    { time: "1:45pm", sort: 1345, name: "Blackjack tournament", room: "Card Room", signUp: true },
  ],
  "2026-12-12": [{ time: "3:30pm", sort: 1530, name: "\"Home for the Holidays\" concert", room: "Acqua Dolce", signUp: true }],
  "2026-12-13": [
    { time: "2pm", sort: 1400, name: "Orpheus Choir outing" },
    { time: "11am", sort: 1100, name: "Sunday brunch", room: "Azure" },
  ],
  "2026-12-14": [{ time: "3:30pm", sort: 1530, name: "Majority Rules game", room: "Rawhide Room", signUp: true }],
  "2026-12-15": [
    { time: "3:45pm", sort: 1545, name: "Happy hour outing: Eddie V's", signUp: true },
    { time: "2:30pm", sort: 1430, name: "Virtual reality, 1 on 1", signUp: true },
  ],
  "2026-12-16": [
    { time: "10:30am", sort: 1030, name: "The Art of Christmas", room: "Rawhide Room", signUp: true },
    { time: "1pm", sort: 1300, name: "Book club", room: "Theater" },
  ],
  "2026-12-17": [
    { time: "10:30am", sort: 1030, name: "Holiday sing-along", room: "Living Room", signUp: true },
    { time: "3pm", sort: 1500, name: "Photography Club", signUp: true },
  ],
  "2026-12-18": [
    { time: "3:30pm", sort: 1530, name: "Holiday piano concert", room: "Rawhide Room", signUp: true },
    { time: "6:45pm", sort: 1845, name: "The Sixties Show outing" },
  ],
  "2026-12-19": [
    { time: "3:30pm", sort: 1530, name: "A cappella holiday concert", room: "Rawhide Room", signUp: true },
    { time: "12:45pm", sort: 1245, name: "Cirque Musica outing" },
  ],
  "2026-12-20": [{ time: "11am", sort: 1100, name: "Sunday brunch", room: "Azure" }],
  "2026-12-21": [{ time: "3:30pm", sort: 1530, name: "Trivia time", room: "Rawhide Room", signUp: true }],
  "2026-12-22": [{ time: "5pm", sort: 1700, name: "Alastair Langley-Cook", room: "Acqua Dolce" }],
  "2026-12-24": [{ time: "4:30pm", sort: 1630, name: "Christmas Eve buffet", room: "Azure" }],
  "2026-12-25": [{ time: "11am", sort: 1100, name: "Christmas Day brunch", room: "Azure" }],
  "2026-12-27": [{ time: "11am", sort: 1100, name: "Sunday brunch", room: "Azure" }],
  "2026-12-31": [
    { time: "5:30pm", sort: 1730, name: "New Year's Eve party", room: "Rawhide Room" },
    { time: "4:30pm", sort: 1630, name: "New Year's Eve buffet", room: "Azure" },
  ],
  "2027-01-01": [{ time: "11am", sort: 1100, name: "New Year's Day brunch", room: "Azure" }],
  "2027-01-03": [{ time: "11am", sort: 1100, name: "Sunday brunch", room: "Azure" }],
};

/**
 * "Today at Vi" card: up to two highlights for `today`, plus a "Tomorrow" line
 * only when tomorrow's top event needs a reservation. Null on quiet days.
 */
export function viCard(today: string, tomorrow: string): string | null {
  const picks = (VI_EVENTS[today] || []).slice(0, 2).sort((a, b) => a.sort - b.sort);
  if (!picks.length) return null;
  const lines = picks.map((e) => (e.room ? `${e.time} ${e.name} · ${e.room}` : `${e.time} ${e.name}`));
  const card = `🎭 Today at Vi:\n\n${lines.join("\n")}`;
  const next = (VI_EVENTS[tomorrow] || [])[0];
  if (next?.signUp) {
    // The Memoryboard app caps text posts at 140 characters; drop the
    // "Tomorrow" line rather than risk the post being rejected.
    const withNext = `${card}\n\nTomorrow: ${next.name} (sign up)`;
    if (withNext.length <= 140) return withNext;
  }
  return card;
}
