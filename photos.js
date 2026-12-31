/* ============================================================
   LES PHOTOS DE L'ALBUM : c'est le seul fichier à modifier.

   Pour ajouter une photo :
   1. mets l'image (.jpg ou .png) dans le dossier "photos" ;
   2. pour le cercle : copie un bloc { ... }, avec sa virgule, puis change-le ;
      pour la Queen : copie une ligne "queen-1.jpg", puis change-la.

   Écris le nom du fichier exactement pareil : majuscules, tirets, .jpg
   ============================================================ */

const TITRE = "Nos plus beaux jours";

// Date de début, au format année-mois-jour, par exemple "2026-08-16".
// Affiche "Ensemble depuis ..." sous le titre. Laisse "" pour ne rien afficher.
const ENSEMBLE_DEPUIS = "";

// Nos photos et meilleurs moments (le cercle 3D)
// enHaut: true  =  la photo est aussi accrochée en haut de la page (3 au maximum)
const CERCLE = [
  {
    photo: "cercle-2026-05-29.jpg",
    date: "2026-05-29",
    texte: `Nhar drna awl mini khrja awl dora a pied wakha makanch w9t bzf ms ca ma ft plaisir (DAAAMN JATK ZWINA...)`
  },
  {
    photo: "cercle-2026-07-12.jpg",
    date: "2026-07-12",
    texte: `Bsr maymknch ndwi ela 2026 ou mandwich ela nhar jiti tfrjti fiya wakha maktbach nl3bo mais frhtini bzffff la presence dialk w chofa li knt kanchofk mn tiran maymknch ela jhd kitzad w kbrti biya w jiti fchmch w shd emri nsa dak nhar ghadi n3awdoha mousta9balan inchaalah.`
  },
  {
    photo: "cercle-2026-08-16.jpg",
    date: "2026-08-16",
    texte: `Nhar 3titini ahsn cadeau li frhni wakha rbi eatini ahsn cadeau li hiya li nti + awl shooting photo lina + jiti 3ndi`
  },
  {
    photo: "cercle-2026-11-11.jpg",
    date: "2026-11-11",
    enHaut: true,
    texte: `Le 11/11 !! awl w9fa 3nd moul lwrd, awl chriya dial lwrd w awl bouquet ghadi n3tih fhiyati lahsn bnt fhad L3alam.(Maymknch chhal cute)<333`
  },
  {
    photo: "cercle-2026-12-07.jpg",
    date: "2026-12-07",
    enHaut: true,
    texte: `Nhar li at3tini chi haja atb9a maaya dima, nchm fiha rihtk w t3tini jhd hint kan7ss bik dima maaya lik nti jatk walo mais ana chi haja kbira. En plus de ca etitk lhoodie likan 3jbk w frhti bih w tanti tchemi fih rithi hhhh. Merci bebe`
  },
  {
    photo: "cercle-2026-12-12.jpg",
    date: "2026-12-12",
    enHaut: true,
    texte: `Ewa le 12/12 journée et soirée inoubliables. Bditha btexte li sdmtk w frhtk bih li rattrapit bih le 11/11 w salina b une soirée waaaaaa3ra bzf li dwzt maak ahsn w9t wlikant ahssn decision drt howa mchit maak. Swrt aziyen bnt ghnit mea maa ahsn bnt w finalement t3chit maa the cutest girl in the world. M3a tfar9na maa twhchtk maa glt maymknch ikon sala nhar maskhitch.`
  },
  {
    photo: "cercle-2026-12-18.jpg",
    date: "2026-12-18",
    texte: `Tswira dawiya ela rassha hhhhh merci pour le foulard hbiba <3`
  },
];

// The QUEEN'S pictures (sans date ni description)
const QUEEN = [
  "queen-1.jpg",
  "queen-2.jpg",
  "queen-3.jpg",
  "queen-4.jpg",
  "queen-5.jpg",
  "queen-6.jpg",
];
