# Renate Online – statisk demo for GitHub Pages

Denne grenen inneholder en ferdigbygd, statisk utgave av hjelpesenteret. GitHub Pages serverer HTML, CSS, JavaScript og JSON-filer. Den kjører ikke PHP, database eller backend.

Demoen inneholder:

- søk med hurtigforslag mens du skriver og en egen side med søkeresultater
- kategorier, temaer og populære spørsmål
- vedlikeholdsguiden med artikler og bilder
- en statisk demo av chatten med Lena

**Demo:** https://taikiyakitaiyaki.github.io/Renate-Online/

## Lena i Pages-demoen

GitHub Pages kjører ingen server. Derfor gjør ikke denne utgaven live-kall til Claude, og det finnes ingen API-nøkkel i nettleseren.

- **Forhåndsinnspilte svar:** 16 vanlige spørsmål ble stilt til Lena i prototypen. Svarene er lagret i `lena/answers.js`. Når et spørsmål ligner på et av disse, viser demoen det tilhørende svaret gradvis, med lenker til relevante guider. Dette inkluderer eksempler på overlevering ved spørsmål om pakke og retur.
- **Andre spørsmål:** Demoen søker i hjelpesenterets statiske tekster. Lena viser svaret som «Demo – søk i hjelpesenteret».
- **Personvern:** Spørsmål og meldinger sendes ikke til en backend eller AI-tjeneste. Samtalen lagres i `sessionStorage` i den aktuelle nettleserfanen og kan følge med når du navigerer mellom sidene i samme fane.

Under skrivefeltet står det at chatten er en demo.

## GitHub Pages-oppsett

Publiseringskilden for denne demoen er grenen `PrøvbarDemo` og mappen `/ (root)`.

For å kontrollere eller endre oppsettet:

1. Gå til **Settings → Pages**.
2. Under **Build and deployment**, velg **Deploy from a branch**.
3. Velg `PrøvbarDemo` og `/ (root)`, og trykk **Save**.

Sjekk **Actions** eller **Deployments** for status på den nyeste Pages-byggingen. Eldre kjøringer kan fortsatt vises i historikken; det betyr ikke i seg selv at flere grener publiseres samtidig.

## Forhåndsvisning lokalt

Kjør:

```sh
node tools/serve.mjs
```

Åpne deretter http://localhost:4173/Renate-Online/. Forhåndsvisningsserveren bruker samme undermappe-oppsett og 404-side som Pages.

## Lage Pages-utgaven på nytt

Eksportverktøyene ligger i denne grenen. Prototypen må kjøre lokalt fra grenen `Provbar-demo-update` mens eksporten henter sidene:

```sh
node tools/record-lena.mjs
node tools/export.mjs
```

`record-lena.mjs` gjør et Claude-kall for hvert spørsmål når svarene tas opp på nytt. Dette trengs ikke for å bruke Pages-demoen. `export.mjs` henter sidene fra den lokale prototypen og lager statiske filer.

Hold eventuell lokal API-konfigurasjon privat. Ikke legg `.env` eller API-nøkler i Pages-grenen.

## Kjøre prototypen med backend og live AI-chat

GitHub Pages-demoen bruker forhåndsinnspilte svar. Hvis du vil prøve prototypen med backend og live AI-chat, må du kjøre den lokalt fra branchen [`Provbar-demo-update`](https://github.com/taikiyakitaiyaki/Renate-Online/tree/Provbar-demo-update).

Se README-en i den branchen for oppsett og startinstruksjoner. Live-chatten krever lokal API-konfigurasjon. Ikke del eller legg API-nøkler i GitHub.

## Forskjeller fra prototypen

- Lena er en forhåndsinnspilt demo med lokalt søk, ikke en live AI-chat.
- Samtalen sendes ikke til en server.
- Den røde stripen er merket «Prototype».
- Sidene har `noindex` for å redusere risikoen for at demoen forveksles med Creative Arts offisielle hjelpesenter.
- Mobilvisningen tilpasser toppfelt og kapittellenker til smale skjermer.
