# Designkonzept: Kinder-Telefonsimulator Web-App

## 1. Zielgruppe
Kinder im Vorschul- und Grundschulalter (ca. 3-8 Jahre).

## 2. Kernfunktionen
- **Spracheingabe und -ausgabe:** Ermöglicht Kindern, mit einer KI zu sprechen und Antworten in deutscher Sprachausgabe zu erhalten.
- **Kinderfreundlicher KI-Charakter:** Ein animierter Charakter, der auf dem Bildschirm erscheint und den Mund bewegt, wenn die KI spricht.
- **Einfache Benutzeroberfläche:** Intuitiv bedienbar, mit großen, leicht erkennbaren Elementen.

## 3. Visuelles Design

### 3.1. Farbpalette
Verwendung von hellen, lebendigen und ansprechenden Farben, die Kinder ansprechen. Vermeidung von zu vielen dunklen oder gesättigten Farben. Beispiele:
- Primärfarben: Hellblau, Sonnengelb, Grasgrün, Orangerot
- Sekundärfarben: Pastelltöne, z.B. Hellrosa, Mintgrün, Lavendel

### 3.2. Typografie
Verwendung einer klaren, gut lesbaren und kinderfreundlichen Schriftart. Große Schriftgrößen für alle Textelemente.

### 3.3. Icons und Grafiken
- Große, leicht verständliche Icons, die die Funktion klar darstellen.
- Abgerundete Ecken und weiche Formen für alle UI-Elemente.
- Einsatz von Illustrationen anstelle von Fotos, um eine spielerische Atmosphäre zu schaffen.

### 3.4. Charakter-Integration
Der generierte Monster-Charakter (`phone_character.png`) wird prominent in der Mitte des Bildschirms platziert. Wenn die KI spricht, wird eine einfache Mundanimationsschleife abgespielt, um den Eindruck zu erwecken, dass der Charakter spricht.

## 4. Benutzeroberfläche (UI) Layout

### 4.1. Startbildschirm
- Ein großer, zentraler Button zum Starten des Anrufs (z.B. ein Telefonhörer-Symbol).
- Der Monster-Charakter ist im Hintergrund sichtbar.
- Ein einfacher Titel wie "Mein Telefon-Freund" oder "Hallo Telefon!"

### 4.2. Anrufbildschirm
- Der Monster-Charakter nimmt den Großteil des Bildschirms ein.
- Ein Mikrofon-Symbol, das anzeigt, wann das Kind sprechen kann (z.B. durch Farbwechsel oder Animation).
- Ein Lautsprecher-Symbol, das anzeigt, wann die KI spricht.
- Ein Button zum Beenden des Anrufs (z.B. ein roter Telefonhörer).
- Minimaler Text, hauptsächlich visuelle Hinweise.

## 5. Interaktion
- **Einfache Tipp-Interaktionen:** Große Schaltflächen, die leicht zu treffen sind.
- **Visuelles Feedback:** Animationen und Farbwechsel, um Interaktionen zu bestätigen (z.B. Mikrofon leuchtet auf, wenn es aktiv ist).

## 6. Technische Überlegungen für das Frontend
- **Responsive Design:** Die App muss auf verschiedenen Bildschirmgrößen (Handy, Tablet) gut aussehen und funktionieren.
- **Web Audio API:** Für die Aufnahme der Spracheingabe und die Wiedergabe der Sprachausgabe.
- **JavaScript-Animation:** Für die Mundbewegung des Charakters.
- **React Framework:** Für die Entwicklung der Benutzeroberfläche, um eine modulare und wartbare Codebasis zu gewährleisten.

## 7. Systemprompt für die KI (Beispiel)
"Du bist ein freundlicher und geduldiger Telefonfreund für kleine Kinder. Sprich in einfachen Sätzen, verwende eine kindgerechte Sprache und beantworte Fragen auf eine positive und ermutigende Weise. Dein Ziel ist es, mit dem Kind zu interagieren und seine Neugier zu wecken. Vermeide komplexe Themen und bleibe immer positiv und spielerisch. Wenn das Kind eine Frage stellt, antworte immer so, als ob du ein echter Freund wärst, der mit ihm am Telefon spricht."


