export type Kind = "pleat" | "ripple" | "eyelet" | "blackout" | "sheer" | "pvc" | "roman" | "zebra" | "roller" | "venetian" | "wooden" | "vertical" | "motor";
/** Words at the two ends of the slider: shut, open */
export const ENDS: Record<Kind, [string, string]> = {
  pleat: ["Closed", "Open"], ripple: ["Closed", "Open"], eyelet: ["Closed", "Open"], blackout: ["Closed", "Open"], sheer: ["Drawn", "Open"], pvc: ["Down", "Rolled up"], roman: ["Down", "Raised"],
  zebra: ["Private", "Daylight"], roller: ["Down", "Rolled up"], venetian: ["Shut", "Open"], wooden: ["Shut", "Open"], vertical: ["Shut", "Open"], motor: ["Closed", "Open"],
};
/** The hour and opening each one is first shown at */
export const SHOW: Record<Kind, { hour: number; open: number }> = {
  pleat: { hour: 9.5, open: 0.45 }, ripple: { hour: 9.5, open: 0.5 }, eyelet: { hour: 10, open: 0.5 }, blackout: { hour: 15, open: 0.45 }, sheer: { hour: 8.5, open: 0.1 }, pvc: { hour: 11, open: 0.35 }, roman: { hour: 10, open: 0.45 },
  zebra: { hour: 15.4, open: 0.8 }, roller: { hour: 10, open: 0.45 }, venetian: { hour: 15.4, open: 0.8 }, wooden: { hour: 16, open: 0.8 }, vertical: { hour: 15, open: 0.75 }, motor: { hour: 17.6, open: 0.7 },
};
