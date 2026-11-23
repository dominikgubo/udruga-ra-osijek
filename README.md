# Udruga RA Osijek

Statička web-stranica na hrvatskom, izrađena u Node.js. Projekt koristi lokalne fotografije i fontove.

## Lokalni pregled

Pokreni `npm run dev` iz ove mape i otvori adresu koju terminal ispiše. Nakon izmjene sadržaja ponovno pokreni naredbu. Za izradu statičkog izlaza pokreni `npm run build`. Gotove stranice i njihove datoteke nalaze se u `dist/`.

## Uređivanje sadržaja

- **Događaji** se uređuju u polju `events` u [src/content.mjs](src/content.mjs). `slug` je jedinstven dio URL-a sastavljen od malih ASCII slova, brojeva i crtica. `startsAt` sadrži datum, vrijeme i pomak vremenske zone, primjerice `2027-01-30T16:00:00+01:00`. Za najave s datumom bez godine upiši prikaz termina u `schedule`. `publishedAt` je datum objave u formatu `GGGG-MM-DD`. Postavi `poster: true` za prikaz cijelog plakata na kartici i stranici događaja.
- **Predstavljanje udruge** uređuje se u polju `about`. U polju `contacts` upiši službenu e-adresu, cijelu HTTPS poveznicu Facebook stranice i Viber broj s međunarodnim pozivnim brojem, primjerice u formatu `+385…`.
- **Fotografije** su u [public/assets](public/assets). Dodaj JPG i u polju `photos` navedi njegovo ime, opis i dimenzije. Za PNG navedi i `extension: 'png'`. Početna fotografija ima i manju varijantu `nh-6-mala.jpg`. Zajedničke dijelove stranica uređuješ u `src/templates.mjs`, a pojedine sekcije u `src/build.mjs`.

## Vizualni materijali

Grb, fotografije sa susreta i nordijskog hodanja te plakati događaja potječu iz priloženih materijala Udruge RA. Cormorant Garamond i Lato distribuiraju se prema licencama SIL Open Font License koje su priložene uz fontove.
