import { useEffect, useState } from "react";
export function useGespeichert(schluessel, startwert) {
  const [wert, setWert] = useState(() => {
    const gespeichert = localStorage.getItem(schluessel);
    return gespeichert ? JSON.parse(gespeichert) : startwert;
  });
  useEffect(() => {
    localStorage.setItem(schluessel, JSON.stringify(wert));
  }, [schluessel, wert]);
  return [wert, setWert];
}
