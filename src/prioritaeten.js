export const PRIORITAETEN = [
  { wert: "sehrUnnoetig", text: "Sehr unnötig", rang: 0 },
  { wert: "niedrig", text: "Niedrig", rang: 1 },
  { wert: "normal", text: "Normal", rang: 2 },
  { wert: "hoch", text: "Hoch", rang: 3 },
  { wert: "sehrHoch", text: "Sehr hoch", rang: 4 },
];
export function rangVon(priority) {
  const gefunden = PRIORITAETEN.find((p) => p.wert === priority);

  return gefunden ? gefunden.rang : 0;
}
