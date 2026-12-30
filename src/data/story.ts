import type { Kind } from "./kinds";
/** The home page day: what hangs on the window at each hour, and why. */
export const STORY: { hour: number; kind: Kind; open: number; time: string; h: string; p: string; to: string; link: string }[] = [
  { hour: 8, kind: "sheer", open: 0.12, time: "8 in the morning", h: "Keep the light, lose the stares", p: "A sheer softens the view into the room and lets the whole morning in.", to: "/curtains/sheer-curtains/", link: "Sheer and net curtains" },
  { hour: 15.3, kind: "venetian", open: 0.8, time: "3 in the afternoon", h: "Steer the sun with one turn", p: "Tilt the slats and the glare leaves your desk, while the breeze still comes through.", to: "/blinds/venetian-blinds/", link: "Venetian blinds" },
  { hour: 16.3, kind: "blackout", open: 0, time: "Half past 4, west side", h: "Shut the hard sun out", p: "Blackout cloth, floor to ceiling, for the bedroom that bakes every evening.", to: "/curtains/blackout-curtains/", link: "Blackout curtains" },
  { hour: 17.75, kind: "motor", open: 0.92, time: "Quarter to 6", h: "Open the sunset from your chair", p: "A motor in the track, a remote in your hand, and a full wall of curtain glides away.", to: "/motorised-curtains/", link: "Motorised curtains" },
  { hour: 20.8, kind: "roman", open: 0, time: "9 at night", h: "Close the day softly", p: "A Roman blind folds down flat, in the same cloth as your curtains if you like.", to: "/blinds/roman-blinds/", link: "Roman blinds" },
];
/** Cloth colours offered in the room */
export const COLOURS: [string, string][] = [["Arthouse red", "#bd2c35"], ["Sea blue", "#2c6f99"], ["Teak", "#8a5a3c"], ["Sand", "#cbb292"], ["Turmeric", "#c99c42"], ["Leaf", "#54765a"], ["Charcoal", "#3a3e49"], ["Ivory", "#eee8de"]];
