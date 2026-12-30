/** Loads the 3D room only when it is wanted and the device can draw it, and draws only while it is on screen. */
import type { Room } from "./room";
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export async function mount(box: HTMLElement, frame: (r: Room, dt: number) => void): Promise<{ room: Room; wake: () => void } | null> {
  const saver = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData; if (saver) return null;
  // Let the page paint and settle first
  await new Promise<void>((ok) => (document.readyState === "complete" ? ok() : addEventListener("load", () => ok(), { once: true }))); await new Promise((ok) => setTimeout(ok, 60));
  // Fetch the room now, but build it at the first touch or scroll, or after a short rest. The still picture looks the same until then.
  const early = import("./room").catch(() => null);
  if (scrollY < 8) await new Promise<void>((ok) => { const kinds = ["pointerdown", "pointermove", "touchstart", "wheel", "scroll", "keydown", "input"], go = () => { clearTimeout(t); kinds.forEach((k) => removeEventListener(k, go, true)); ok(); }, t = setTimeout(go, 2500); kinds.forEach((k) => addEventListener(k, go, { passive: true, capture: true })); });
  const canvas = box.querySelector("canvas")!; let room: Room;
  try { const got = await early; if (!got) return null; const { Room } = got; room = new Room(canvas, innerWidth < 800 ? 1.5 : 1.6); } catch { return null; }
  let on = false, raf = 0, last = 0, slow = 0, dpr = room.renderer.getPixelRatio(), quiet = 0;
  const size = () => { room.resize(box.clientWidth, box.clientHeight); wake(); };
  const loop = (now: number) => {
    raf = 0; if (!on) return; const dt = Math.min((now - last) / 1000 || 0.016, 0.05), gap = now - last; last = now;
    frame(room, dt); room.render(dt);
    // Slow phone: draw fewer pixels rather than drop frames
    slow = gap > 30 && gap < 200 ? slow + 1 : Math.max(0, slow - 1); if (slow > 25 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.8); room.quality(dpr); slow = 0; }
    if (!calm() || now < quiet) raf = requestAnimationFrame(loop);
  };
  const wake = () => { quiet = performance.now() + 900; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  // Prepare the materials in the background so the first picture does not freeze the page
  size(); frame(room, 0.016); await Promise.race([room.renderer.compileAsync(room.scene, room.cam).catch(() => null), new Promise((ok) => setTimeout(ok, 3000))]);
  new ResizeObserver(size).observe(box);
  new IntersectionObserver(([e]) => { on = e.isIntersecting && !document.hidden; wake(); }).observe(box);
  document.addEventListener("visibilitychange", () => { const r = box.getBoundingClientRect(); on = !document.hidden && r.bottom > 0 && r.top < innerHeight; wake(); });
  const host = box.parentElement!; const move = (e: PointerEvent) => { const r = box.getBoundingClientRect(); room.point(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2, 1); wake(); };
  host.addEventListener("pointermove", move, { passive: true }); host.addEventListener("pointerleave", () => room.point(0, 0, 0)); addEventListener("scroll", wake, { passive: true });
  canvas.addEventListener("webglcontextlost", () => { on = false; box.classList.remove("live"); });
  size(); frame(room, 0.016); room.render(0.016); if (scrollY > 60) canvas.style.transition = "none"; box.classList.add("live");
  if (import.meta.env.DEV) (window as unknown as { tick: unknown }).tick = (n = 60) => { for (let i = 0; i < n; i++) { frame(room, 0.05); room.render(0.05); } };
  return { room, wake };
}
export const clock = (h: number) => { const m = Math.round((h * 60) / 5) * 5, H = Math.floor(m / 60); return `${H % 12 || 12}:${String(m % 60).padStart(2, "0")} ${H < 12 ? "am" : "pm"}`; };
