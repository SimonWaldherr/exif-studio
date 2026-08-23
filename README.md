# EXIF Studio 2.0 — Next Gen

Eine privacy-first Bildwerkstatt, die vollständig im Browser läuft. EXIF Studio liest, prüft, bereinigt und exportiert Bilder ohne Upload der Bilddatei.

## Was ist neu in 2.0?

- Neue, geführte Oberfläche: Vorschau, Datenschutz-Check, Metadaten, Bearbeitung und Export sind klar getrennt.
- Pro Bild eigener Zustand: Batch-Export verwendet die korrekte Orientierung, GPS-Information und QR-Automatik jeder einzelnen Datei.
- Ehrlicher Exportpfad:
  - JPEG ohne Pixeländerung wird bei Bereinigung byte-orientiert verarbeitet; die Bilddaten werden nicht neu komprimiert.
  - Erst bei Bildanpassungen, Resize, QR oder Formatwechsel rendert der Browser eine neue Bilddatei.
  - Unveränderte Originale können direkt als Originaldatei exportiert werden.
- Selektive EXIF-Steuerung für GPS, MakerNotes, eingebettete Vorschau, Ausrichtung sowie Bilddetails.
- Datenschutz-Check für Standort, Kamera, Urheberrecht und Aufnahmezeit.
- Standort direkt im Überblick: GPS-Koordinaten, Exportstatus und eine interaktive MapLibre-Karte sind an einem Ort. Die automatische Kartenansicht lässt sich über eine kleine Checkbox dauerhaft abschalten.
- Fortschrittsanzeige bei Batch-Export, ZIP-Download, verständliche Statusmeldungen und tastaturbedienbare Oberfläche.
- Aktualisierte PWA-App-Shell mit Icon und gezieltem Offline-Cache. Kartendaten werden bewusst nicht gespeichert.

## Starten

Für eine echte PWA-Erfahrung (Service Worker) die App über `localhost` oder HTTPS öffnen:

```bash
python3 -m http.server 8080
```

Dann [http://localhost:8080](http://localhost:8080) öffnen. Zum einfachen Ausprobieren lässt sich auch `index.html` direkt im Browser öffnen; einzelne Browser schränken dann jedoch den Service Worker ein.

## Arbeitsablauf

1. Bilder per Drag & Drop oder über **Bilder hinzufügen** importieren.
2. Im Bereich **Überblick** den Datenschutz-Check ansehen.
3. Unter **Metadaten** alle lesbaren Tags durchsuchen oder kopieren.
4. Den Standort direkt im **Überblick** auf der MapLibre-Karte prüfen oder den Marker verschieben; unter **Bearbeiten** lassen sich Koordinaten auch manuell eingeben.
5. Unter **Export** Metadaten-Strategie, Format, Größe und optionalen QR-Code wählen.
6. Das aktive Bild oder die gesamte Warteschlange als ZIP exportieren.

Das Original bleibt bei allen Exporten unverändert.

## Metadaten-Strategien

| Strategie | JPEG ohne Pixeländerung | Andere Formate / Pixeländerung |
| --- | --- | --- |
| Alles entfernen | Metadatensegmente werden ohne Neucodierung der Bilddaten entfernt. | Das Bild wird ohne Metadaten neu gerendert. |
| Gezielt steuern | Gewählte EXIF-Felder werden erhalten, entfernt oder angepasst. | Das Bild wird neu gerendert; neue EXIF-Daten lassen sich nur in JPEG einbetten. |
| Original bewahren | Die Originaldatei bleibt unangetastet, falls keine Änderung anfällt. | Bei Rendering können browserabhängig nicht alle ursprünglichen Metadaten/Profile erhalten bleiben. |

JPEGs nutzen einen verlustfreien Segmentpfad für die Bereinigung. APP0/JFIF- und APP14/Adobe-Decoderinformationen bleiben erhalten, weil sie für die korrekte Darstellung benötigt werden; EXIF, XMP, IPTC, ICC-Profile und Kommentare werden entfernt. Bei selektiven Änderungen wird `piexifjs` verwendet.

## Datenschutz

- Bildinhalte und EXIF-Daten werden im Browser verarbeitet und nicht an einen Server hochgeladen.
- Bibliotheken werden beim ersten Laden von CDNs bezogen und können danach durch den Service Worker zwischengespeichert werden.
- Bei Bildern mit GPS-Daten wird die MapLibre-Karte standardmäßig im Überblick angezeigt. Dafür ruft der Browser Kartendaten des Demo-Tile-Providers ab; die Bilddatei selbst bleibt lokal. Die Checkbox **„Standort automatisch auf Karte zeigen“** deaktiviert dies dauerhaft.
- Große Bilder und Batch-Exporte benötigen Arbeitsspeicher des Browsers. Die App begrenzt Canvas-Operationen auf 80 Millionen Pixel.

## Technischer Aufbau

Die Anwendung bleibt bewusst ohne Backend und Build-Schritt nutzbar:

- `index.html` – semantische App-Struktur
- `styles.css` – responsives V2-Designsystem
- `app.js` – UI, Bildzustand, EXIF- und Export-Pipeline
- `sw.js` – PWA-Cache mit bewusst ausgeschlossenen Kartendaten

Externe Browser-Bibliotheken: [ExifReader](https://github.com/mattiasw/ExifReader), [piexifjs](https://github.com/hMatoba/piexifjs), [JSZip](https://stuk.github.io/jszip/), [qrcode](https://github.com/soldair/node-qrcode) und [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/).

## Manuelle Prüfliste

- JPEG mit GPS: **Alles entfernen** soll eine neue Datei ohne Standortdaten liefern.
- JPEG mit Orientierung 6/7: Pixel automatisch ausrichten und mit mehreren Bildern exportieren.
- PNG/WebP: Bereinigen, Größenänderung und Formatwechsel testen.
- Batch mit unterschiedlichen Kameras und QR-Auto: jede Datei muss eigene QR-Daten verwenden.
- Auf mobilen Geräten prüfen, dass die Oberfläche ohne horizontalen Scroll funktioniert.
- Standortkarte mit und ohne GPS, aktivierter/deaktivierter Auto-Anzeige sowie im Offline-Modus testen.
