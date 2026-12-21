// Each track starts with a full scene. Later samples update only changed attributes.
export function play(host, data, index, instant) {
  const elements = data.nodes.map((tag) =>
    document.createElementNS("http://www.w3.org/2000/svg", tag),
  );
  const frames = data.steps[index];
  function apply(patch) {
    for (const [key, attrs] of patch) {
      const el = elements[key];
      for (const [name, value] of Object.entries(attrs)) {
        if (name === "children")
          el.replaceChildren(...(value || []).map((n) => elements[n]));
        else if (name === "content") el.textContent = value ?? "";
        else if (value === null) el.removeAttribute(name);
        else el.setAttribute(name, value);
      }
    }
  }
  apply(frames[0][1]);
  host.replaceChildren(elements[0]);
  let pointer = 1,
    raf;
  // Restore only fields touched by the repeating tail, leaving settled actors alone.
  const repeat = !instant && frames.at(-1)[0] > 11500;
  const tail = repeat ? frames.findIndex(([time]) => time >= 6000) : -1;
  const reset = new Map();
  function remember(patch) {
    for (const [key, attrs] of patch) {
      const element = elements[key];
      if (!reset.has(key)) reset.set(key, {});
      const original = reset.get(key);
      for (const name of Object.keys(attrs)) {
        if (Object.hasOwn(original, name)) continue;
        if (name === "children")
          original[name] = Array.from(element.children, (child) =>
            elements.indexOf(child),
          );
        else if (name === "content") original[name] = element.textContent;
        else original[name] = element.getAttribute(name);
      }
    }
  }
  let start = performance.now();
  function advance(now) {
    while (pointer < frames.length && frames[pointer][0] <= now - start) {
      const patch = frames[pointer][1];
      if (repeat && pointer >= tail) remember(patch);
      apply(patch);
      pointer++;
    }
    if (repeat && pointer === frames.length) {
      apply(reset);
      pointer = tail;
      start = now - frames[tail][0];
    }
    if (pointer < frames.length) raf = requestAnimationFrame(advance);
  }
  advance(instant ? Infinity : start);
  return () => cancelAnimationFrame(raf);
}
