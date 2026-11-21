# Udruga RA Osijek

Statička web-stranica na hrvatskom, izrađena u Node.js. Projekt koristi lokalne fotografije i fontove.

## Lokalni pregled

Pokreni `npm run dev` iz ove mape i otvori adresu koju terminal ispiše. Nakon izmjene sadržaja ponovno pokreni naredbu. Za izradu statičkog izlaza pokreni `npm run build`. Gotove stranice i njihove datoteke nalaze se u `dist/`.

## Uređivanje sadržaja

- **Događaji** se uređuju u polju `events` u [src/content.mjs](src/content.mjs). `slug` je jedinstven dio URL-a sastavljen od malih ASCII slova, brojeva i crtica. `startsAt` sadrži datum, vrijeme i pomak vremenske zone, primjerice `2027-01-30T16:00:00+01:00`. Za najave s datumom bez godine upiši prikaz termina u `schedule`. `publishedAt` je datum objave u formatu `GGGG-MM-DD`. Postavi `poster: true` za prikaz cijelog plakata na kartici i stranici događaja.
- **Predstavljanje udruge** uređuje se u polju `about`. U polju `contacts` upiši službenu e-adresu, cijelu HTTPS poveznicu Facebook stranice i Viber broj s međunarodnim pozivnim brojem, primjerice u formatu `+385…`.
- **Fotografije** su u [public/assets](public/assets). Dodaj JPG i u polju `photos` navedi njegovo ime, opis i dimenzije. Za PNG navedi i `extension: 'png'`. Početna fotografija ima i manju varijantu `jutro-uz-rijeku-mala.jpg`. Zajedničke dijelove stranica uređuješ u `src/templates.mjs`, a pojedine sekcije u `src/build.mjs`.

## Vizualni materijali

Grb, fotografije sa susreta i plakati događaja potječu iz priloženih materijala Udruge RA. Ilustrativne fotografije izrađene su ugrađenim alatom ImageGen. Cormorant Garamond i Lato distribuiraju se prema licencama SIL Open Font License koje su priložene uz fontove.

<details>
<summary>Opisi korišteni za izradu fotografija</summary>

**Jutro uz rijeku**

Photorealistic natural editorial hero photograph for a Croatian community association website. Landscape 3:2, high-quality 35mm photograph from behind three adult friends of different ages (women in their thirties to sixties) quietly seated in meditation, grounded natural poses, on a sun-drenched meadow beside a wide calm river evocative of the Drava near Osijek. Cream linen, muted dusty rose and pale sage clothing. Willow foliage and reeds, distant soft wooded bank, still reflections, warm early morning sun, apricot highlights and gentle haze. Place seated figures mostly in lower center-right, ample quiet landscape around them. Understated cinematic film grain; slightly warm pink-beige color grade, deep natural olive shadows, focus on togetherness and landscape. No lettering, no logos, no watermark, no frame.

**Fotografije aktivnosti**

A perfectly edge-to-edge 3-column by 3-row contact sheet of nine DIFFERENT standalone photographic frames, all nine rectangular frames precisely aligned in an even 3x3 grid with NO gutters, no separators, no borders, and no text. Each photo has its own scene and cohesive editorial 35mm photographic treatment, soft natural sunlight, cream linen, mauve, muted sage, Slavonian autumn and spring. These will be exported as separate website tiles. Top row from left to right: candid multigenerational small group of adults laughing sharing herbal tea at a linen-clad outdoor garden table; woman in mauve top in profile seated meditating with eyes closed in soft window light, wide airy indoor composition; closeup hands painting loose pink botanical watercolor on a cream studio table with palette and brushes. Middle row: pair of adult friends walking through meadow near a river from behind, wildflowers; pale pink glowing lotus flower with circular water ripples, warm mauve and peach; small group of adults in simple gentle yoga poses on mats outdoors in meadow, backlit. Bottom row: wide dreamy view of a curved boardwalk and river in a Slavonian nature park; two adults shown at medium distance doing Nordic walking with poles on a flat gravel path framed by trees; two hikers with small backpacks on a grassy woodland hill looking out across gentle forested green hills. Subjects should remain well inside their own images. Pure detailed realistic photos with no graphic effects, no letters, no watermark. A single overall landscape 3:2 composition.

</details>
