# Tests ATOMOS

Suites de régression exécutées dans Node 22 contre le **moteur extrait du
`index.html` réel du dépôt** (pas une copie figée) :

```bash
node tests/run.mjs
```

## Contenu

| Fichier | Rôle |
|---|---|
| `extract_engine.sh` | extrait les 3 tranches du moteur depuis `index.html` |
| `pre_mini.mjs`, `stub_v3mini.mjs`, `geo_stubs.mjs` | harnais (stubs DOM, `V3`, `Quaternion`) |
| `tst_reg.mjs` | chimie : valences, liaisons ioniques/métalliques/polaires, Hückel π, longueurs de Cordero–Schomaker-Stevenson, fullerènes C60/C70/C100 (census 12 pentagones) |
| `tst_geo.mjs` | géométrie VSEPR : H₂O 105°, NH₃ 107°, XeF₂ 180°, ClF₃ en T, SF₆ octaèdre, benzène planaire régulier, cubane (assemblage forcé) ; **échelle réelle** : longueurs de liaison en Å propres à chaque molécule (C–C 1,52, N≡N 1,108, Na–Cl 2,81… — l'ancienne table realScale donnait 1,2 Å à toutes), cohérence spectacle = realScale × 2 |
| `tst_cage.mjs` | cages tendues : tétraédrane (60°), prismane (60/90°) |
| `tst_rand.mjs` | **démarrages aléatoires** — positions brouillées avant `layout`, donc la forme ne peut venir que de `dgEmbed` + multi-démarrage + sélection par énergie : cubane (cube parfait 90° depuis positions aléatoires), tétraédrane, prismane, **cunéane** (SMILES PubChem `C12C3C4C3C5C1C2C45`, le test discriminant : d(k)=L·√k n'y est pas exacte), cyclobutane (validation du facteur de tension ×1,023 sur une molécule indépendante du cubane : 1,555 Å vs réel 1,548). Chaque cage a **2 essais** avec les mêmes critères : un mauvais bassin sur un seul départ aléatoire (variance ~10 % sur le cunéane, cage la plus discriminante) est signalé par un `⟳` et non compté ; il ne devient un échec que s'il se reproduit au 2ᵉ essai |
| `tst_pc.mjs` | intégration PubChem 3D : parseSdf, isomorphisme VF2 (benzène ↔ SDF benzène OK, H₂O OK), **discrimination d'isomères** (graphe cubane ↔ SDF cunéane : REFUS, et inversement) — jamais la géométrie du mauvais isomère ; **robustesse réseau** (réponses simulées) : échec réseau ou 5xx NON mémorisé dans PC_CACHE (relance à la résolution suivante), 404 formule absente = définitif, géométrie appliquée dès le retour du réseau |
| `tst_horde.mjs` | recherche par IA Horde : parseur `hordeParse` — format strict (formule en 1re ligne validée contre la nôtre, nom, texte brut nettoyé du markdown), rejet des formules erronées/hors-sujet, indices Unicode acceptés, et `fetchR` (une seule relance réseau sur micro-coupure, jamais sur erreur HTTP) |
| `tst_ai.mjs` | géométrie par IA Horde (repli après PubChem) : parseur/validateur `aiParseGeom` — langage pur « Élément x y z », rejet des réponses incohérentes (compte/élément/nombre faux, liaison hors 0,7–2,4 Å, atomes non liés superposés, phrase d'introduction), nettoyage markdown/puces, virgules acceptées |
| `tst_dev.mjs` | mod développeur (tape « jujublob » dans le vide) : détection de séquence `devKey` (délai 3 s, reprise après fausse route, **raccourcis existants L/B intacts hors séquence**), capture tronquée `devPush`, rapport `devReport`, et surtout **auto-diagnostic `devScan`** (le jeu cherche lui-même ses problèmes : liaisons orphelines/non réciproques, longueurs aberrantes, positions NaN, fonctions moteur cassées, molécules sans formule, WebGL absent, sauvegardes inopérantes ; **conscience du plasma quark-gluon** — à T > 1,2·10¹² K les liaisons sont en cours de destruction et une longueur aberrante n'est pas une anomalie) |
| `tst_extra.mjs` | robustesse : re-résolution C60 mémorisée, caféine, C40/C80/C120/C180 (temps) |

## Méthode et honnêteté

- Les molécules tendues (cubane, cunéane…) sont assemblées par liaisons
  forcées (`mb`) car l'auto-solveur produit d'autres isomères : c'est documenté
  dans les tests, pas masqué.
- Le critère « H vers l'extérieur » est le critère générique (le H doit être
  plus loin du centre de gravité du squelette que son carbone hôte), valide
  même pour les cages non sphériques comme le cunéane.
- Limites connues (assumées) : torsions non modélisées ; poids des doublets
  période ≥ 3 à ajuster ; ClF₃ approché (170°/85° contre 175°/87,5° réels) ;
  l'auto-solveur ne trouve pas le cubane tout seul ; environ 10 % des départs
  aléatoires sur le cunéane tombent dans un bassin distordu (arêtes jusqu'à
  1,88 Å) qui gagne la sélection par énergie — mesure : 20–24 réussites / 30
  essais, identique avec plus de redémarrages (v19 testé puis écarté :
  19–26/30, même moyenne, double le temps de calcul).
- Les appels réseau (API Horde, PubChem) ne sont PAS testés ici — le bac à
  sable n'a pas d'accès sortant. Les réponses sont simulées pour les deux :
  parseurs `hordeParse` (12 assertions) et `aiParseGeom` (12 assertions), et
  robustesse réseau de `pubchemGeom`/`PC_CACHE` (échecs transitoires non
  mémorisés, 404 définitif) ; le code est défensif (try/catch, timeouts,
  replis : géométrie PubChem → IA Horde → moteur local ; fiche Horde →
  Wikipédia → « Molécule non répertoriée »).
- La géométrie IA est par nature APPROCHÉE (un petit modèle ne fait pas de
  mécanique moléculaire) : elle n'est utilisée que quand PubChem n'a rien,
  jamais validée = jamais appliquée, et signalée par un toast « approximative
  (IA Horde) ». Elle ne remplace ni PubChem ni le moteur local.
