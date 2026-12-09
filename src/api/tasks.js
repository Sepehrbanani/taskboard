const BASIS = import.meta.env.VITE_API_BASIS ?? "http://localhost:3001";
export async function tasksLaden() {
  const antwort = await fetch(`${BASIS}/tasks`);

  if (!antwort.ok) {
    throw new Error("Fehler beim Laden der Aufgaben");
  }

  const daten = await antwort.json();
  return daten;
}
export async function taskErstellen(neu) {
  const antwort = await fetch(`${BASIS}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(neu),
  });

  if (!antwort.ok) {
    throw new Error("Fehler beim Speichern der Aufgabe");
  }

  return await antwort.json();
}
export async function taskAktualisieren(id, aenderungen) {
  const antwort = await fetch(`${BASIS}/tasks/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(aenderungen),
  });

  if (!antwort.ok) {
    throw new Error("Fehler beim Aktualisieren der Aufgabe");
  }

  return await antwort.json();
}
export async function taskLoeschen(id) {
  const antwort = await fetch(`${BASIS}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!antwort.ok) {
    throw new Error("Fehler beim Löschen der Aufgabe");
  }
}
