export const photos = {
  sharedTrip: { file: 'zajednicki-izlet', extension: 'png', alt: 'Članovi udruge zajedno na izletu', width: 1600, height: 711 },
  outdoorMeditation: { file: 'meditacija-u-prirodi', extension: 'png', alt: 'Sudionice sjede na travi tijekom izleta', width: 1200, height: 1600 },
  mineGroup: { file: 'zajednistvo-rudnik', extension: 'png', alt: 'Članovi udruge zajedno u rudniku s rudarskim kacigama', width: 1600, height: 710 },
  waterfallTrip: { file: 'putovanje-slap', extension: 'png', alt: 'Sudionice izleta fotografiraju se ispred slapa', width: 710, height: 1600 },
  liveMeditation: { file: 'meditacija-uzivo', extension: 'png', alt: 'Geometrijska ilustracija osobe u položaju za meditaciju', width: 1254, height: 1254 },
  onlineMeditation: { file: 'meditacija-online', extension: 'png', alt: 'Geometrijska ilustracija osobe koja meditira ispred računala', width: 1536, height: 1024 },
  association: { file: 'ra-1', alt: 'Govornica se obraća okupljenima na susretu Udruge RA', width: 1100, height: 735 },
  audience: { file: 'ra-2', alt: 'Pogled iz publike prema govornici na susretu Udruge RA', width: 1100, height: 735 },
  walkingPoster: { file: 'ra-3-hodanje', extension: 'png', alt: 'Plakat Udruge RA za školu nordijskog hodanja', width: 1536, height: 960 },
  yogaPoster: { file: 'ra-4-joga', alt: 'Plakat Udruge RA za radionicu joge', width: 1254, height: 1254 },
  yogaGroup: { file: 'joga-skupina', alt: 'Sudionici vježbaju jogu na prostirkama u dvorani', width: 900, height: 1200 },
  yogaPose: { file: 'joga-polozaj-doradena', alt: 'Sudionica pokazuje položaj joge s pregibom unatrag na prostirci', width: 1086, height: 1448 },
  stretching: { file: 'nh-1', alt: 'Sudionici se istežu uz ogradu, a štapovi za hodanje oslonjeni su kraj njih', width: 900, height: 1200 },
  walker: { file: 'nh-2', alt: 'Sudionica nordijskog hodanja na otvorenom', width: 900, height: 1200 },
  warmup: { file: 'nh-3', alt: 'Skupina vježba istezanje uz plavu ogradu blizu vode', width: 1200, height: 900 },
  walkingGroup: { file: 'nh-4', alt: 'Šestero sudionika pozira sa štapovima za nordijsko hodanje', width: 1200, height: 900 },
  walkingTrail: { file: 'nh-5', alt: 'Sudionici hodaju sa štapovima stazom pokraj jesenskog drveća', width: 1200, height: 900 },
  walking: {
    file: 'nh-6',
    small: { file: 'nh-6-mala', width: 800 },
    alt: 'Skupina vježba nordijsko hodanje na livadi pod vedrim nebom',
    width: 1440,
    height: 1080,
  },
};

// Dodajte samo potvrđene podatke. Prazna polja prikazuju status „U pripremi”.
export const contacts = {
  gmail: 'udrugaraosijek@gmail.com',
  facebook: 'https://www.facebook.com/share/1EQcKU4sXX/',
};

export const events = [
  {
    slug: 'skola-nordijskog-hodanja',
    title: 'Škola nordijskog hodanja',
    photo: 'walkingPoster',
    poster: true,
    schedule: '20. i 21. studenoga u 13:00',
    publishedAt: '2026-11-21',
    location: 'Hipodrom, Osijek',
    excerpt: 'Dva termina škole nordijskog hodanja na osječkom hipodromu.',
    related: { label: 'Fotografije nordijskog hodanja', href: '/radionice/nordijsko-hodanje/#fotografije' },
  },
  {
    slug: 'radionica-joge',
    title: 'Radionica joge',
    photo: 'yogaPoster',
    poster: true,
    schedule: '19. studenoga u 16:30',
    publishedAt: '2026-11-21',
    location: 'Vijenac Ivana Meštrovića 26f',
    excerpt: 'Radionica joge u organizaciji Udruge RA.',
    related: { label: 'Fotografije joge', href: '/radionice/joga/#fotografije' },
  },
];

export const demoEvents = [
  {
    slug: 'susret-uz-caj',
    title: 'Susret uz čaj',
    startsAt: '2027-01-30T16:00:00+01:00',
    publishedAt: '2026-11-20',
    location: 'Osijek · primjer lokacije',
    excerpt: 'Opušteno druženje uz šalicu čaja, razgovor i priliku za nova poznanstva.',
    description: 'Zamislili smo susret kao priliku da se upoznamo oslonjeni na ono najjednostavnije: razgovor i vrijeme provedeno zajedno. Na početku bismo se kratko predstavili, a ostatak susreta ostavili otvorenim za razgovor i razmjenu ideja.',
    details: 'Za ovakav susret nije potrebno prethodno iskustvo ni posebna oprema.',
  },
  {
    slug: 'vecer-vodene-meditacije',
    title: 'Večer vođene meditacije',
    startsAt: '2027-02-05T18:00:00+01:00',
    publishedAt: '2026-11-18',
    location: 'Osijek · primjer lokacije',
    excerpt: 'Vrijeme za predah, miran dah i upoznavanje s vođenom meditacijom.',
    description: 'Primjer susreta koji počinje jednostavnim smještanjem u udoban položaj. Laganim uputama pozornost se usmjerava na dah i osjete u tijelu, uz vrijeme za tišinu na kraju.',
    details: 'Za ovakav susret prikladna je udobna odjeća. Vježba se može pratiti sjedeći na stolcu.',
  },
  {
    slug: 'setnja-uz-rijeku',
    title: 'Šetnja uz rijeku',
    startsAt: '2026-10-24T10:00:00+02:00',
    publishedAt: '2026-10-10',
    location: 'Osijek · primjer lokacije',
    excerpt: 'Lagana šetnja i razgovor na otvorenom, u ritmu koji dopušta predah.',
    description: 'Primjer druženja na otvorenom zamišljenog kao lagana šetnja ravnom stazom. Putem ima vremena za kratke stanke, razgovor i promatranje krajolika.',
    details: 'Za ovakav izlet preporučujemo udobnu obuću, vodu i odjeću prilagođenu vremenu.',
  },
];

export const meditations = [
  {
    slug: 'uzivo',
    title: 'Uživo',
    excerpt: 'Meditacija uživo.',
    illustration: 'liveMeditation',
  },
  {
    slug: 'online',
    title: 'Online',
    excerpt: 'Meditacija online.',
    illustration: 'onlineMeditation',
  },
];

export const workshops = [
  {
    slug: 'nordijsko-hodanje',
    title: 'Nordijsko hodanje',
    photo: 'walking',
    excerpt: 'Kretanje na otvorenom uz štapove i ritam prilagođen skupini.',
    description: 'Nordijsko hodanje spaja hod i koordinirano korištenje štapova. Uvodna radionica može obuhvatiti namještanje štapova, vježbu pokreta i kratku zajedničku šetnju.',
    practice: 'Za prvi dolazak provjeri trebaš li ponijeti štapove i kakva je podloga na predviđenoj stazi.',
    gallery: ['stretching', 'walker', 'warmup', 'walkingTrail'],
  },
  {
    slug: 'putovanja',
    title: 'Putovanja',
    photo: 'waterfallTrip',
    excerpt: 'Izleti i otkrivanje mjesta koja vrijedi istražiti zajedno.',
    description: 'Zajednički izlet prilika je da istražiš drugačiji krajolik i provedeš vrijeme u dobrom društvu. Izleti mogu povezati šetnju, razgledavanje i dovoljno vremena za predah.',
    practice: 'Uz najavu izleta potraži mjesto polaska, trajanje, način prijevoza i informacije o prijavi.',
  },
  {
    slug: 'joga',
    title: 'Joga',
    excerpt: 'Pokret, dah i ravnoteža u ritmu koji ti odgovara.',
    description: 'Radionica joge može spojiti jednostavne položaje, pozornost na dah i opuštanje na kraju. Pokreti se mogu prilagoditi iskustvu i mogućnostima polaznika.',
    practice: 'Prije dolaska provjeri kojoj je razini namijenjen susret i trebaš li vlastitu prostirku.',
    gallery: ['yogaGroup', 'yogaPose'],
  },
  {
    slug: 'planinarenje',
    title: 'Planinarenje',
    excerpt: 'Zajednički koraci kroz šume, brežuljke i otvorene vidike.',
    description: 'Planinarski izlet daje vremena za kretanje i upoznavanje krajolika u društvu. Pri odabiru izleta uzmi u obzir duljinu staze, nagib i teren.',
    practice: 'Uz najavu provjeri duljinu i zahtjevnost rute te preporučenu obuću i opremu.',
  },
  {
    slug: 'slikanje',
    title: 'Slikanje',
    excerpt: 'Vrijeme za boju, maštu i vlastiti način izražavanja.',
    description: 'Radionica slikanja prilika je za istraživanje boja, motiva i materijala. Početak može biti jednostavan: odaberi motiv iz prirode i isprobaj kako se boje ponašaju na papiru.',
    practice: 'Pogledaj u najavi radionice koji se materijali koriste i jesu li uključeni.',
  },
];

export const about = [
  { title: 'Tko smo mi?', text: 'Udruga RA je zajednica u nastajanju u Osijeku, s idejom da okupi ljude koje zanimaju osobni rast, priroda, kreativnost i druženje.' },
  { title: 'Naša priča', text: 'Ovdje ćemo ispričati kako se rodila ideja za Udrugu RA i što nas je okupilo.' },
  { title: 'Naša misija i vizija', text: 'Ovdje ćemo predstaviti misiju udruge i viziju zajednice koju želimo graditi.' },
  { title: 'Naše vrijednosti', text: 'Ovdje ćemo podijeliti vrijednosti koje želimo njegovati u radu udruge i u susretima s ljudima.' },
  { title: 'Što želimo postići?', text: 'Ovdje ćemo predstaviti prve ciljeve i načine na koje se možeš uključiti.' },
];
