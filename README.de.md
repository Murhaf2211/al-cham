[English](README.md) · **Deutsch** · [العربية](README.ar.md)

# Al-Cham-Übersetzungsbüro — Bremen

Responsive One-Page-Website für ein deutsch-arabisches Übersetzungs- und Dolmetscherbüro in Bremen, mit EN/DE/AR-Sprachumschalter (Englisch Standard, Arabisch RTL).

▶️ Live demo: https://murhaf2211.github.io/al-cham/

![Screenshot](docs-screenshot.png)

## Über das Projekt

Website eines realen Kleinunternehmens mit HTML, CSS und Vanilla JavaScript: Hero, Dienstleistungen (Übersetzen, Dolmetschen, Kostenvoranschlag), Kontaktbereich und Footer mit der Büroadresse. Das Kontaktformular ist eine Front-end-Demo mit Validierung — es sendet und speichert nichts; Kontakt erfolgt telefonisch oder per E-Mail.

## Funktionen

- EN / DE / AR-Sprachumschalter für die wichtigsten UI-Texte, gespeichert in `localStorage`, `?lang=de|ar`, Arabisch mit `dir="rtl"`
- Sticky Header, mobile Navigation, Smooth Scrolling (IntersectionObserver)
- Komprimierte, skalierte Bilder (referenzierte Bilder um ~90 % kleiner)
- Favicon, Apple Touch Icon und Web-App-Manifest aus dem Bürologo

## Technologien

HTML5, CSS3 (Flexbox/Grid, Media Queries), Vanilla JavaScript.

## Lokal starten

`index.html` im Browser öffnen oder den Ordner statisch servieren, z. B. `python3 -m http.server`.

## Mögliche Erweiterungen

- Die langen deutschen Leistungsbeschreibungen ebenfalls auf EN/AR übersetzen
- Echtes Formular-Backend
