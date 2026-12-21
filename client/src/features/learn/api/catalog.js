import lessons from "./lessons.json";
export { lessons };
const tracks = import.meta.glob("./motion/*.bin", {
  query: "?url&no-inline",
  import: "default",
  eager: true,
});

export function stored(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list)
      ? list.filter((id) => lessons.some((l) => l.id === id))
      : [];
  } catch {
    return [];
  }
}
export function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep this session usable if the browser blocks storage.
  }
}
export async function load(id, signal) {
  const response = await fetch(tracks[`./motion/${id}.bin`], { signal });
  if (!response.ok) throw Error("Missing motion track");
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).json();
}
