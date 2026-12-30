import type { Kind } from "../data/kinds";
import { mount, clock } from "./view";
import { compose } from "./frame";
/** The room at the top of a service page, showing one curtain or blind. */
export async function solo() {
  const root = document.querySelector<HTMLElement>(".solo")!, box = root.querySelector<HTMLElement>(".view")!, k = root.dataset.kind as Kind, open = root.querySelector<HTMLInputElement>(".r-open")!, hour = root.querySelector<HTMLInputElement>(".r-hour")!, out = root.querySelector("output")!, form = root.querySelector("form")!;
  open.value = String(+root.dataset.open! * 100); hour.value = root.dataset.hour!; form.addEventListener("submit", (e) => e.preventDefault());
  const now = { open: +root.dataset.open!, hour: +root.dataset.hour! }; out.textContent = clock(now.hour);
  const got = await mount(box, (room, dt) => {
    const e = 1 - Math.exp(-dt * 5); now.open += (+open.value / 100 - now.open) * e; now.hour += (+hour.value - now.hour) * e; room.hour = now.hour;
    room.covers.set(k, { open: now.open, show: 1 }); compose(room, 0, 1, 0.16); root.classList.toggle("dim", room.dark);
  });
  if (!got) { form.hidden = true; return; }
  open.addEventListener("input", got.wake); hour.addEventListener("input", () => { out.textContent = clock(+hour.value); got.wake(); });
  form.addEventListener("change", (e) => { const t = e.target as HTMLInputElement; if (t.name === "colour") { got.room.color(k, t.value); got.wake(); } });
}
