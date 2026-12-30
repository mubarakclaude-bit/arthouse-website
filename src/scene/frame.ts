import type { Room } from "./room";
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** `low` above 0.1 is the service page hero: a shorter picture, so the camera stands further back. Looks straight at the window. `panel` is 1 when controls sit over the bottom of the picture. */
export function compose(r: Room, panel = 0, back = 1, low = 0.1) {
  const phone = innerWidth <= 860; r.shot.z = mix(1.9, phone ? (innerWidth > 600 ? 7.8 : 6) : mix(low > 0.1 ? 6.9 : 6.2, 7.3, panel), back); r.shot.y = r.shot.look = 1.5; r.shot.x = 0;
  r.shift.set(0, (phone ? mix(low, -0.05, panel) : mix(0.108, 0.045, panel)) * back);
}
