export interface ClassSlot {
  time: string;
  title: string;
  subtitle: string;
  timingNote?: string;
  startTimeConfirmed?: boolean;
  endTimeConfirmed?: boolean;
}

export interface DaySchedule {
  day: string;
  dayIndex: number; // 0=Sun, 1=Mon, ..., 6=Sat
  classes: ClassSlot[];
  rest?: boolean;
}

// Updated from the September 9 schedule notes and Luis’s September 30 screenshot clarifications.
// Dillan confirmed client approval of the listed timetable on October 29, 2026.
// Start-only entries still have no invented end time. See docs/schedule-audit-2026-09-10.md for historical sources.
// December 2026 update for the two all-levels sessions. Saturday Kids Striking is separate.
export const muayThai: ClassSlot = {
  time: "18:45 – 19:45", title: "Muay Thai", subtitle: "All Levels",
  startTimeConfirmed: true, endTimeConfirmed: true,
};

export const schedule: DaySchedule[] = [
  {
    day: "MON",
    dayIndex: 1,
    classes: [
      { time: "06:00 – 07:00", title: "Adults NoGi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "10:00 – 11:00", title: "Adults NoGi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "16:45", title: "Kids 6–7 Gi", subtitle: "Ages 6–7 · Advanced", startTimeConfirmed: true, timingNote: "Contact the academy for this session’s end time." },
      { time: "17:30 – 18:30", title: "Kids 8–14 Gi", subtitle: "Ages 8–14 · Beginners welcome", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "18:30 – 20:00", title: "Adults Gi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      muayThai,
    ],
  },
  {
    day: "TUE",
    dayIndex: 2,
    classes: [
      { time: "10:00 – 11:00", title: "Adults Gi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "16:00 – 16:45", title: "Tiny Dragons Gi", subtitle: "Ages 4–5 · Fundamentals", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "16:45 – 17:30", title: "Kids 6–7 Gi", subtitle: "Ages 6–7", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "17:30 – 18:30", title: "Kids 8–14 Wrestling", subtitle: "Ages 8–14", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "18:30 – 20:00", title: "Adults Advanced NoGi", subtitle: "Advanced", startTimeConfirmed: true, endTimeConfirmed: true },
    ],
  },
  {
    day: "WED",
    dayIndex: 3,
    classes: [
      { time: "06:00 – 07:00", title: "Adults Gi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "10:00 – 11:00", title: "Adults NoGi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "16:45", title: "Kids 6–7 NoGi", subtitle: "Ages 6–7 · Advanced", startTimeConfirmed: true, timingNote: "Contact the academy for this session’s end time." },
      { time: "17:30 – 18:30", title: "Kids 8–14 NoGi", subtitle: "Ages 8–14 · Beginners welcome", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "18:30 – 20:00", title: "Adults NoGi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      muayThai,
    ],
  },
  {
    day: "THU",
    dayIndex: 4,
    classes: [
      { time: "10:00 – 11:00", title: "Adults Gi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "16:00 – 16:45", title: "Tiny Dragons Gi", subtitle: "Ages 4–5 · Fundamentals", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "16:45 – 17:30", title: "Kids 6–7 Gi", subtitle: "Ages 6–7", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "17:30 – 18:30", title: "Kids Advanced NoGi", subtitle: "Ages 8–14 · Advanced", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "18:30 – 20:00", title: "Competition Training", subtitle: "Competition", startTimeConfirmed: true, endTimeConfirmed: true },
    ],
  },
  {
    day: "FRI",
    dayIndex: 5,
    classes: [
      { time: "06:00 – 07:00", title: "Adults NoGi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "10:00 – 11:00", title: "Women’s NoGi", subtitle: "Fundamentals", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "17:30 – 18:30", title: "Kids 8–14 Gi", subtitle: "Ages 8–14 · Beginners welcome", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "18:30 – 20:00", title: "Adults Gi", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
    ],
  },
  {
    day: "SAT",
    dayIndex: 6,
    classes: [
      { time: "11:00 – 12:30", title: "Adults & Teens Wrestling", subtitle: "All Levels", startTimeConfirmed: true, endTimeConfirmed: true },
      { time: "12:15", title: "Kids Striking", subtitle: "Kids", startTimeConfirmed: true, timingNote: "Contact the academy for this session’s end time." },
    ],
  },
  {
    day: "SUN",
    dayIndex: 0,
    classes: [],
    rest: true,
  },
];

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const muayThaiDays = schedule.filter(day => day.classes.includes(muayThai))
  .map(day => weekdays[day.dayIndex] + "s").join(" & ");

export function formatClassTime(time: string) {
  const [hour, minutes] = time.split(":");
  return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) < 12 ? "AM" : "PM"}`;
}

export const muayThaiHours = muayThai.time.split(" – ").map(formatClassTime).join(" – ");

/** Parse "06:00" into total minutes from midnight */
function parseTime(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

/** Parse "06:00 – 07:30" into [startMinutes, endMinutes] */
function parseTimeRange(range: string): [number, number] {
  const [start, end] = range.split("–").map((s) => s.trim());
  return [parseTime(start), end ? parseTime(end) : Number.NaN];
}

/** Get current Central Time date */
function getCentralTime(): Date {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })
  );
}

export interface ActiveClassInfo {
  dayIndex: number;
  day: string;
  classSlot: ClassSlot;
}

/** More than one class can be running, e.g. BJJ and Muay Thai. */
export function getCurrentClasses(): ActiveClassInfo[] {
  const now = getCentralTime();
  const today = schedule.find(day => day.dayIndex === now.getDay());
  if (!today || today.rest) return [];
  const minutes = now.getHours() * 60 + now.getMinutes();
  return today.classes.filter(slot => {
    if (!slot.startTimeConfirmed || !slot.endTimeConfirmed) return false;
    const [start, end] = parseTimeRange(slot.time);
    return minutes >= start && minutes < end;
  }).map(classSlot => ({ dayIndex: today.dayIndex, day: today.day, classSlot }));
}

export function getCurrentClass(): ActiveClassInfo | null {
  return getCurrentClasses()[0] ?? null;
}

/** Find the next upcoming class (Central Time) */
export function getNextClass(): ActiveClassInfo | null {
  const now = getCentralTime();
  const currentDay = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Check remaining classes today first, then cycle through the week
  for (let offset = 0; offset < 7; offset++) {
    const checkDay = (currentDay + offset) % 7;
    const daySchedule = schedule.find((d) => d.dayIndex === checkDay);
    if (!daySchedule || daySchedule.rest) continue;

    for (const cls of daySchedule.classes) {
      if (!cls.startTimeConfirmed) continue;
      const [start] = parseTimeRange(cls.time);
      // If same day, only consider classes that haven't started yet
      if (offset === 0 && start <= currentMinutes) continue;
      return { dayIndex: checkDay, day: daySchedule.day, classSlot: cls };
    }
  }

  return null;
}

/** Check if a specific class slot on a specific day is currently active */
export function isClassActive(dayIndex: number, timeRange: string): boolean {
  const slot = schedule.find(day => day.dayIndex === dayIndex)?.classes.find(cls => cls.time === timeRange);
  if (!slot?.startTimeConfirmed || !slot.endTimeConfirmed) return false;
  const now = getCentralTime();
  const currentDay = now.getDay();
  if (currentDay !== dayIndex) return false;

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [start, end] = parseTimeRange(timeRange);
  return currentMinutes >= start && currentMinutes < end;
}

/** Shared program detail rows prevent separate, stale page timetables. */
export function getProgramClassDetails(program: "adult" | "kids" | "wrestling") {
  return schedule.flatMap(day => day.classes.filter(slot => {
    if (program === "wrestling") return slot.title.includes("Wrestling");
    if (program === "kids") return (slot.title.startsWith("Kids") || slot.title === "Tiny Dragons Gi") && !/Wrestling|Striking/.test(slot.title);
    return (slot.title.startsWith("Adults") && !slot.title.includes("Wrestling")) || slot.title === "Competition Training";
  }).map(slot => ({
    label: `${day.day} · ${slot.title} · ${slot.subtitle}`,
    times: `${slot.time} Central Time`,
    note: [slot.timingNote, slot.title === "Advanced NoGi" || slot.title === "Competition Training" ? "Confirm age eligibility with the academy" : ""].filter(Boolean).join("; "),
  })));
}
