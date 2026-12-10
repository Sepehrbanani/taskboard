# TaskBoard

Ein TaskBoard, das mit React und Vite entwickelt wurde. Die Anwendung ermöglicht es, Aufgaben zu erstellen, zu bearbeiten, zu löschen und zu verwalten.

## Funktionen

- Neue Aufgaben mit Priorität erstellen
- Aufgaben als erledigt oder offen markieren
- Aufgabentitel bearbeiten und speichern
- Bearbeitung mit Escape abbrechen
- Aufgaben löschen
- Aufgaben nach Status filtern: Alle, Offen, Erledigt
- Aufgaben nach Titel suchen
- Aufgaben nach Priorität sortiert anzeigen
- Anzahl der offenen Aufgaben anzeigen

## Verwendete Technologien

- React
- Vite
- JavaScript
- React Router
- TanStack Query
- JSON Server
- CSS

## Projekt lokal starten

### 1. Abhängigkeiten installieren

```bash
npm install
```

### 2. JSON Server starten

```bash
npx json-server db.json --port 3001
```

### 3. React-Anwendung starten

In einem zweiten Terminal:

```bash
npm run dev
```

Die Anwendung ist anschließend unter `http://localhost:5173` erreichbar.

## Produktions-Build testen

```bash
npm run build
npm run preview
```

Der fertige Build wird im Ordner `dist` erstellt.
Die Vorschau ist unter http://localhost:4173/ erreichbar.

## Hinweise

Die Aufgaben werden über eine lokale JSON-Server-API gespeichert. Der JSON Server muss für die Nutzung der Anwendung gestartet sein.

Das Projekt wurde im Rahmen der Weiterbildung bei der DBE Academy entwickelt.
