import { lessons } from "../api/catalog";
export const chapters = Array.from(
  new Set(lessons.map((l) => l.chapter)),
  (title) => ({
    title,
    items: lessons.filter((lesson) => lesson.chapter === title),
  }),
);
export function resolveLesson(id, stage) {
  const lesson = lessons.find((l) => l.id === id) ?? lessons[0];
  const index =
    id === lesson.id && /^\d+$/.test(stage)
      ? Math.max(0, Math.min(Number(stage) - 1, lesson.steps.length - 1))
      : 0;
  return { lesson, index };
}
export function lessonPath(lesson, index) {
  return "/main/learn/" + lesson.id + "/" + (index + 1);
}
export function findLessons(filter, savedOnly, marks) {
  const query = filter.trim().toLowerCase();
  return lessons.filter(
    (l) =>
      (!savedOnly || marks.includes(l.id)) &&
      (l.title + " " + l.chapter + " " + l.id).toLowerCase().includes(query),
  );
}
export function trackIndex(length, step, reverse) {
  return reverse ? length - 1 - step : step;
}

export function prediction(next) {
  const rows = next.facts?.rows;
  const focus = rows?.find((row) => row.active) ?? rows?.[0];
  if (focus) return "What will “" + focus.label + "” show after the next step?";
  if (next.memory) return "Which address will the next pointer lead to?";
  if (next.search) return "Which half of the search range can we rule out?";
  return (
    "What will change in the diagram when you advance to “" + next.label + "”?"
  );
}
