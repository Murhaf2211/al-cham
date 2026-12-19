**English** · [Deutsch](README.de.md) · [العربية](README.ar.md)

# Al-Cham Translation Office — Bremen

Responsive one-page website for a German–Arabic translation and interpreting office in Bremen, with an EN/DE/AR language switcher (English default, Arabic RTL).

▶️ Live demo: https://murhaf2211.github.io/al-cham/

![Screenshot](docs-screenshot.png)

## About the project

A real small-business website built with HTML, CSS and vanilla JavaScript: hero, services (written translation, interpreting, free quote), contact section and footer with the office address. The contact form is a front-end demo with validation — it does not send or store data; contact happens by phone or email.

## Features

- EN / DE / AR language switcher for the main UI text, persisted in `localStorage`, `?lang=de|ar` URL override, Arabic `dir="rtl"`
- Sticky header, mobile navigation, smooth scrolling (IntersectionObserver)
- Compressed, resized images (referenced images reduced by ~90%)
- Favicon, Apple touch icon and web app manifest generated from the office logo

## Technologies

HTML5, CSS3 (Flexbox/Grid, media queries), vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, e.g. `python3 -m http.server`.

## Possible extensions

- Translate the long German service descriptions into EN/AR as well
- Real form backend / mailto composition
