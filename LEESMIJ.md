# Vibe Engineering — website V1

Eén statische pagina (HTML, CSS, een klein beetje JavaScript). Geen frameworks, geen database, geen build-stap.

## Bestanden

```
index.html              De website
404.html                Foutpagina
assets/css/style.css    Vormgeving
assets/js/config.js     Social-media-links (hier aanpassen)
assets/js/main.js       Zet de social links op de pagina
assets/img/             Logo (vector), favicon, deelafbeelding (og-image.png)
assets/fonts/           Lettertypen (Archivo), lokaal meegeleverd
.htaccess               Apache-instellingen (404, caching, compressie, https)
robots.txt, sitemap.xml Voor zoekmachines
```

## Uploaden naar Yourhosting

1. Log in op het Yourhosting-controlepaneel en open Bestandsbeheer (of gebruik FileZilla met de FTP-gegevens uit het controlepaneel).
2. Ga naar de webmap van vibeengineering.nl (meestal `public_html` of `httpdocs`).
3. Upload de inhoud van deze map, niet de map zelf. `.htaccess` begint met een punt en kan verborgen zijn: zet "verborgen bestanden tonen" aan.
4. Zet het gratis SSL-certificaat aan. Werkt `https://www.vibeengineering.nl`? Haal dan in `.htaccess` de `#`-tekens weg bij "Force HTTPS".

## Social links aanpassen

Pas de links aan in `assets/js/config.js`. Leeg laten (`""`) = die link niet tonen. Contact loopt via de socials; er staat bewust geen e-mailadres op de site.

## Later uitbreiden

Nieuwe secties kun je in `index.html` toevoegen als een extra `<section>` binnen `<main>`. Een extra pagina (bijvoorbeeld een Lab zodra er iets te laten zien is) maak je door `index.html` te kopiëren en de inhoud van `<main>` te vervangen.
Na het wijzigen van CSS of JavaScript: verhoog het nummer achter `?v=` in `index.html`.
