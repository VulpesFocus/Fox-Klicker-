# 🦊 Fuchs's Bäckerei – Cookie Clicker

Ein kleiner Cookie Klicker mit einen Fuchs Touch. Klicke auf den Fuchs, sammle Füchse und kaufe Upgrades. Gebaut mit HTML, CSS und JavaScript.

![Fuchs's Bäckerei Screenshot](image.png)

## ✨ Features

- **Klick-System:** Klick auf den Fuchs, um Füchse zu sammeln (mit Hover-Animation).
- **Upgrades:**
  - **2X Klick:** Verdoppelt die Klick-Stärke (Kosten steigen × 3).
  - **AutoKlicker:** Produziert automatisch +1 Fuchs pro Sekunde (Kosten steigen × 3).
- **Personalisierung:** Gib deiner Bäckerei einen eigenen Namen (mit Validierung).
- **Auto-Speicherung:** Fortschritt bleibt via `localStorage` erhalten (Füchse, Upgrades, Name).
- **Reset-Button:** Setzt das Spiel mit Sicherheitsabfrage (`confirm`) zurück.
- **Modernes Design:** Farbverlauf, halbtransparente Boxen, sanfte Hover-Effekte.

## 🛠️ Technologien

- **HTML5** – Semantische Struktur
- **CSS3** – Farbverlauf, Transparenz, `transform: scale()` für Hover-Effekte
- **JavaScript** – `setInterval`, DOM-Manipulation, Event-Handling, `localStorage`, `prompt()`/`confirm()`

## 🚀 Lokal starten

Einfach das Repo klonen und die `index.html` im Browser öffnen – kein Build-Prozess nötig:

```bash
git clone https://github.com/VulpesFocus/DEIN-REPO-NAME.git
# index.html im Browser öffnen
