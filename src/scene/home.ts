import { STORY } from "../data/story";
import { type Kind } from "../data/kinds";
import { mount, clock } from "./view";
import { compose } from "./frame";
type Opt = { k: Kind; n: string; p: string; o: number; e: [string, string] };
const mix = (a: number, b: number, t: number) => a + (b - a) * t, sm = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export async function start() {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T, stage = $("stage"), box = stage.querySelector<HTMLElement>(".view")!, beats = [...stage.querySelectorAll<HTMLElement>(".beat")];
  const opts = JSON.parse($("d-data").textContent!) as Opt[], kind = $<HTMLSelectElement>("d-kind"), open = $<HTMLInputElement>("d-open"), hour = $<HTMLInputElement>("d-hour");
  // What the visitor has chosen; the room follows smoothly
  const pick = { k: "ripple" as Kind, open: 0.5, hour: 10, color: "#bd2c35" }, now = { k: "ripple" as Kind, open: 0.5, show: 1, hour: 10 };
  const states = [{ hour: 7, kind: "ripple" as Kind, open: 0 }, ...STORY.map((s) => ({ hour: s.hour, kind: s.kind, open: s.open }))], last = states.length;
  let p = -1;
  // Position in the day: whole numbers fall where a text card is centred on the screen
  const says = beats.map((b) => b.querySelector<HTMLElement>(".say")!), hand = $("hand"), top = document.querySelector<HTMLElement>(".top")!;
  // Position in the day: a whole number when that part of the page is centred on the screen
  const where = () => { const mid = innerHeight / 2, c = beats.map((b) => { const r = b.getBoundingClientRect(); return r.top + r.height / 2; }); let i = 0; while (i < c.length - 1 && c[i + 1] <= mid) i++; return i === c.length - 1 ? i : i + Math.min(1, Math.max(0, (mid - c[i]) / (c[i + 1] - c[i]))); };
  // Words hold still on the wall and fade. They leave with the real scroll position, and arrive only once the room has caught up,
  // so two sets of words never meet. The last set rides away with the page once its section fills the screen.
  const words = () => {
    const goal = Math.max(0, where()), end = beats[last].getBoundingClientRect().top;
    says.forEach((el, n) => { const o = 1 - sm(0.2, 0.42, Math.max(Math.abs(goal - n), Math.abs(p - n))); el.style.opacity = o.toFixed(3); el.style.pointerEvents = o < 0.4 ? "none" : ""; });
    says[last].classList.toggle("set", end <= 0); top.classList.toggle("clear", end > -8);
  };
  const got = await mount(box, (room, dt) => {
    const goal = Math.max(0, where()); p += (goal - p) * (1 - Math.exp(-dt * 6)); if (p < 0 || Math.abs(goal - p) > 2.5) p = goal;
    const i = Math.min(Math.floor(p), last), q = i >= last ? 0 : p - i; room.covers.forEach((c) => (c.show = 0));
    const put = (k: Kind, o: number, s: number) => { const c = room.covers.get(k) ?? { open: 0, show: 0 }; if (s > c.show || !room.covers.has(k)) room.covers.set(k, { open: o, show: s }); };
    // Follow the controls
    const e = 1 - Math.exp(-dt * 5); if (now.k !== pick.k) { now.show -= dt * 2.6; if (now.show <= 0) { now.k = pick.k; now.show = 0; now.open = 0.2; } } else now.show = Math.min(1, now.show + dt * 1.7); now.open += (pick.open - now.open) * e; now.hour += (pick.hour - now.hour) * e;
    const at = (n: number) => (n < last ? states[n] : { hour: now.hour, kind: now.k, open: now.open }), a = at(i), b = at(Math.min(i + 1, last)), sa = i === last ? now.show : 1, sb = i + 1 >= last ? now.show : 1;
    // The first curtain opens the whole page, so it moves over the full step
    const out = i === 0 ? sm(0.05, 0.9, q) : sm(0.08, 0.52, q), inn = i === 0 ? 1 : sm(0.46, 0.92, q);
    const slides = a.kind === "motor" || a.kind === "ripple" || a.kind === "blackout"; put(a.kind, mix(a.open, i === 0 || slides ? 1 : a.open, out), sa * (i === 0 ? 1 - sm(0.75, 1, q) : 1 - out)); if (q > 0) put(b.kind, b.kind === a.kind ? b.open : mix(i === 0 ? b.open : 0, b.open, inn), sb * inn);
    room.hour = mix(a.hour, b.hour, sm(0.1, 0.9, q)); room.color("ripple", p > last - 1.2 ? pick.color : "#bd2c35"); if (p > last - 0.6 && now.k !== "pvc") room.color(now.k, pick.color); else for (const s of STORY) room.color(s.kind);
    // Step back from the cloth to the whole window
    const back = i === 0 ? sm(0.05, 0.95, q) : 1, play = sm(last - 0.6, last, p); compose(room, play, back);
    // Words come and go on the wall, dark by day and white at night
    words();
    const light = p < 0.45 || room.dark; stage.classList.toggle("dim", light); top.classList.toggle("dim", light);
    hand.textContent = clock(room.hour); hand.style.opacity = String(sm(0.5, 0.9, p) * (1 - play));
  });
  if (!got) { stage.classList.add("flat"); const see = () => { top.classList.toggle("clear", scrollY < 8); }; addEventListener("scroll", see, { passive: true }); see(); return; }
  stage.classList.add("on");
  addEventListener("scroll", words, { passive: true }); addEventListener("resize", words); words();
  // Tabbing to a link brings its scene with it
  says.forEach((el, n) => el.addEventListener("focusin", (ev) => { if ((ev.target as HTMLElement).matches(":focus-visible")) beats[n].scrollIntoView({ block: "center" }); }));
  const say = () => { const o = opts.find((x) => x.k === pick.k)!, low = o.n.replace(/^(?!Roman|Venetian)[A-Z](?=[a-z])/, (c) => c.toLowerCase()), c = stage.querySelector<HTMLInputElement>("[name=colour]:checked")!; $("d-shut").textContent = o.e[0]; $("d-end").textContent = o.e[1]; $("d-time").textContent = clock(pick.hour); $("d-read").textContent = `More about ${low}`; $<HTMLAnchorElement>("d-read").href = o.p; $<HTMLAnchorElement>("d-ask").href = $<HTMLAnchorElement>("d-ask").href.replace(/text=.*/, "text=" + encodeURIComponent(`Hello Arthouse, I would like to know more about ${low}${pick.k === "pvc" ? "" : ` in a colour like ${c.getAttribute("aria-label")!.toLowerCase()}`}.`)); got.wake(); };
  kind.addEventListener("change", () => { pick.k = kind.value as Kind; const o = opts.find((x) => x.k === pick.k)!; pick.open = o.o; open.value = String(o.o * 100); say(); });
  open.addEventListener("input", () => { pick.open = +open.value / 100; got.wake(); }); hour.addEventListener("input", () => { pick.hour = +hour.value; say(); });
  stage.addEventListener("change", (e) => { const t = e.target as HTMLInputElement; if (t.name === "colour") { pick.color = t.value; say(); } }); stage.querySelector("form")!.addEventListener("submit", (e) => e.preventDefault());
  pick.k = kind.value as Kind; pick.open = +open.value / 100; pick.hour = +hour.value; pick.color = stage.querySelector<HTMLInputElement>("[name=colour]:checked")!.value; say();
  if (import.meta.env.DEV) (window as unknown as { ROOM: unknown }).ROOM = got;
}
