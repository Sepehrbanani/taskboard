export const PRIORITAETEN = [
  { wert: "niedrig", text: "Niedrig", rang: 1 },
  { wert: "normal", text: "Normal", rang: 2 },
  { wert: "hoch", text: "Hoch", rang: 3 },
];
export function rangVon(priority) {
  const gefunden = PRIORITAETEN.find((p) => p.wert === priority);

  return gefunden ? gefunden.rang : 0;
}
