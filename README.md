# ATOMOS · Chambre de réaction atomique

Simulateur de réactions chimiques à l'échelle atomique, en un seul fichier HTML.
Visualisation 3D temps réel (Three.js) : nuage électronique, noyau, nucléons, quarks et gluons.

Le dépôt contient **deux applications indépendantes** :

| Fichier | Application | Échelle |
|---|---|---|
| `index.html` | **ATOMOS** — chambre de réaction atomique | atome → quarks |
| `cellula.html` | **CELLULA** — atelier de matière macroscopique | voxel de 5 cm → objets du quotidien |
| `stelarium.html` | **STELARIUM** — atelier cosmique | astéroïde → trou noir supermassif |

## Lancer

Ouvrir `index.html` dans un navigateur compatible WebGL2 (connexion requise :
Three.js, polices et recherches Wikipédia/PubChem sont chargées en ligne).

Aucun serveur ni build nécessaire — tout est dans le fichier.

## Fonctionnalités

- **Table périodique complète** (118 éléments) : injection d'atomes dans la chambre de réaction
- **Chimie en direct** : détection des liaisons covalentes / polaires / ioniques /
  **métalliques** (alliages type NaK), transfert d'électrons, électrons libres,
  valences non saturées (⚠)
- **Géométrie VSEPR** des molécules assemblées
- **Gabarits de molécules réelles** : quand la chambre contient C₈N₈O₁₆
  (octanitrocubane), C₈H₈ (cubane), C₆H₆ (benzène), S₈ (octasoufre), C₆₀
  (fullerène) ou une nappe hexagonale C₆ₛ²H₆ₛ (coronène, circumcoronène…),
  la connectivité et la géométrie vraies sont utilisées — cube rigide à angles
  C–C–C de 90° pour les cubanes, cycle hexagonal plan à 120° pour le benzène,
  couronne plissée pour le S₈, icosaèdre tronqué (12 pentagones + 20 hexagones)
  pour le C₆₀, nappe planaire aromatique (Kekulé) pour les PAH. Géométries
  générées mathématiquement. Le gabarit s'applique si la composition de la
  chambre est exacte, éventuellement complétée d'atomes inertes (gaz nobles)
- **Chambre illimitée** : plus de limite d'atomes
- **Éjection au lieu de suppression** : un composé homoatomique impossible
  (au-delà de HOMO_MAX) éjecte l'atome excédentaire hors de la molécule
  au lieu de le supprimer
- **Fiche élément** : Z, masse, protons/neutrons/électrons, charge, valence,
  électronégativité (Pauling), énergie de liaison par nucléon (formule semi-empirique
  de Bethe-Weizsäcker), configuration électronique
- **Recherche en ligne** de la molécule détectée (Wikipédia FR, repli PubChem)
- **Zoom multi-échelle** : de l'atome aux quarks, avec étiquette d'échelle dynamique
- **Composés impossibles refusés** : aucune molécule homoatomique ne dépasse sa
  taille réelle maximale (H₂, N₂, O₃, C₆₀, S₈…) — un composé du type O₉₉ ne peut
  jamais se former ; les atomes qui restent seuls sont autorisés et marqués ⚠
- **Glisser-déposer** : attrapez un atome pour le déplacer ; lâchez-le près d'un autre
  pour tenter de forcer une liaison (la valence des autres liaisons se redistribue)
- **Persistance** : la chambre est restaurée au rechargement (localStorage)
- **Capture d'écran**, 3 spectres de couleurs, rotation automatique
- **Mode Éditeur / Spectateur** : en Spectateur, la navigation est libre et le
  tableau périodique disparaît ; l'éditeur permet déplacement d'atomes et
  **cassage de molécules** (étirer deux atomes liés)
- **Thermodynamique** : deux curseurs en haut — température (38 pK → 5,5×10¹² K)
  et pression (−100 MPa → 10³⁴ Pa). États de la matière calculés pour tous les
  éléments (distances, agitation visuelle, compression sous pression), eau
  solide/liquide/gaz, plasma quark-gluon aux extrêmes
- **Gabarit diamant** : 64 atomes de carbone en réseau sp³

## Contrôles

| Action | Contrôle |
|---|---|
| Tourner / déplacer / zoomer | Glisser · clic droit · molette (vers le curseur) |
| Déplacement clavier | ZQSD·WASD ou flèches |
| Sélectionner un atome | Clic (simple) |
| Injecter N atomes d'un coup | Clic droit sur un élément → nombre |
| Déplacer un atome | Glisser (clic maintenu sur l'atome) |
| Forcer une liaison | Lâcher l'atome déplacé près d'un autre |
| Centrer un atome | Double-clic · ou `F` |
| Zoom quarks (suivi d'un nucléon) | Double-clic sur le noyau |
| Suivre la sélection | `L` |
| Recadrer | `0` |
| Capture d'écran | `⇧+S` |
| Dérive (rotation auto) | `⇧+D` |
| Échelle réelle | `R` |
| Vider la chambre | `V` |
| Replier le tableau périodique | `T` |
| Pause | `Espace` |
| Spectre Or / Glace / Carmin | `1` / `2` / `3` |
| Éditeur / Spectateur | `E` |
| Étirer / casser une liaison | Glisser un atome lié (éditeur) |
| Température / Pression | Curseurs en haut |

## Crédits

Créateurs : **Claude · Qwen · DeepSeek · Mistral · Jujublob**

---

# CELLULA · Atelier de matière macroscopique

Suite d'ATOMOS (`cellula.html`, un seul fichier HTML) : on ne manipule plus des
atomes mais des **voxels de 5 cm** dans une chambre de 4,8 m × 2 m × 4,8 m.
Chaque voxel a une **vraie composition chimique** (densités réelles, formules
stœchiométriques), et toute la physique découle de cette chimie — comptage
d'Avogadro réel pour l'affichage, combustion équilibrée mol à mol, vrais points
de fusion, vrai budget d'oxygène de la pièce (~1884 mol d'air fermé).

## Matériaux (compositions réelles)

Acier (Fe₁₀₀C₁, ρ 7850) · aluminium · cuivre · or · silicium · verre (SiO₂) ·
bois (cellulose C₆H₁₀O₅) · plastique (PE C₂H₄) · eau · glace · sel (NaCl) ·
acide (HCl aq) · nourriture (glucose C₆H₁₂O₆) · paraffine (C₂₅H₅₂) · graphite ·
rouille (Fe₂O₃) · vapeur · fumée.

## La chimie est réelle

- **Combustion stœchiométrique** : C₆H₁₀O₅ + 6 O₂ → 6 CO₂ + 5 H₂O ;
  C₂₅H₅₂ + 38 O₂ → 25 CO₂ + 26 H₂O — l'air de la chambre a un budget O₂ fini,
  les feux s'éteignent sous 5 % d'O₂
- **Métabolisme du chat** : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + 2870 kJ —
  le chat mange, dépense ~2,7 kJ/s, suffoque si O₂ < 13 %, brûle, meurt de faim
- **Acides** : dissolvent l'aluminium (rapide), l'acier (moyen), le cuivre
  (lent) ; l'**or, le verre, le silicium et le carbone résistent**
- **Rouille** : 4 Fe + 3 O₂ + H₂O → Fe₂O₃ (lente, comme dans la réalité)
- **Fusion/solidification** aux vrais points de fusion (acier 1773 K, alu 933 K,
  verre 1723 K, eau 273/373 K) ; les fondus s'écoulent
- **Dissolution** du sel dans l'eau ; conduction thermique entre matériaux ;
  convection des gaz (vapeur, fumée) qui se condensent en refroidissant

## Presets

Fourchette (acier) · Voiture (acier + vitres verre + roues graphite + phares or) ·
Avion (fuselage aluminium creux, ailes, dérive, moteurs) · Puce IA (substrat
plastique, pistes cuivre, die silicium, broches or) · Labo de chimie (établi,
béchers, acide, brûleur) · Bougie (paraffine + mèche) · Verre d'eau · Glaçon.

## Contrôles CELLULA

| Action | Contrôle |
|---|---|
| Construire / Effacer (peindre en glissant) | Outils `1` / `2` |
| Torche (+T) / Gel (−T) / Allumer | Outils `3` / `4` / `5` (répétition en maintien) |
| Taille du pinceau | Curseur (rayon 0–5) |
| Placer un objet | Menu déroulant (se place au curseur) |
| Faire entrer un chat | Bouton 🐈 |
| Pause | `Espace` |

*Limite honnête : 10²⁵ atomes par objet sont impossibles à simuler dans un
navigateur — CELLULA modélise la matière méscopiquement, mais avec les
compositions, la stœchiométrie et les comptages réels.*

---

# STELARIUM · Atelier cosmique

Troisième application (`stelarium.html`, un seul fichier HTML) : on construit
des **amas de matière de vraie masse** (10²⁰ kg → 10³¹ kg) et la gravité
newtonienne fait le reste — accrétion, arrondissement en planètes, allumage
de la fusion, évolution stellaire, supernova, trous noirs.

## Physique réelle

- **Gravité N-corps** (newtonienne adoucie, intégration à pas adaptatif,
  vitesse plafonnée à 2×10⁶ m/s) ; accélération du temps ×1 → ×10⁵
- **Fusion nucléaire par masse** : seuils réels — 0,08 M☉ d'hydrogène allume
  la fusion H → He (naines brunes 0,013 M☉) ; relation masse-luminosité
  L ∝ M^3,5 ; durée de vie t ∝ M^-2,5
- **Évolution stellaire** : séquence principale → géante rouge (He → C, O) →
  supergéante (C, O → Si) → cœur de fer ; **T_eff déduite de L et R par
  Stefan-Boltzmann**, couleurs = **corps noir de Planck**
- **Supernova** : cœur de fer — ≥ 20 M☉ → **trou noir** (r_s = 2GM/c²,
  T de Hawking affichée), ≥ 8 M☉ → **étoile à neutrons** (~11 km,
  ρ ≈ 5×10¹⁷ kg/m³) ; étoiles légères → **naine blanche** ;
  24 fragments métalliques éjectés à ~0,003c
- **Planètes** : rayon réel R = (3M/4πρ)^⅓ avec densités vraies (roche 3000,
  fer 7800, eau 1000, H 1340) ; températures d'équilibre radiatif calculées
  depuis le flux stellaire réel ; **zone habitable** [0,75 ; 1,4]·√(L/L☉) UA
- **Pression centrale** : estimation hydrostatique P ≈ 3GM²/8πR⁴
- **Disque d'accrétion** autour des trous noirs qui engloutissent de la matière

## Scénarios

Système stellaire (1 M☉ + 5 planètes dont une océanique dans la zone
habitable) · Étoile binaire · Trou noir de 10 M☉ + disque de gaz.

## Contrôles STELARIUM

| Action | Contrôle |
|---|---|
| Lâcher un amas de matière | Clic dans le vide (matériau + masse au choix) |
| Attraper / lancer un corps | Glisser un corps (vitesse au lâcher) |
| Suivre un corps | Double-clic · ou `F` |
| Détruire un corps | `Suppr` |
| Accélérer le temps | Curseur ×1 → ×10⁵ |
| Évolution stellaire | Bouton ⏩ |
| Pause | `Espace` |

*Limite honnête : gravité newtonienne (pas de relativité générale), tailles
visuelles non à l'échelle les unes par rapport aux autres, évolution stellaire
accélérée par le bouton ⏩ — mais masses, seuils de fusion, luminosités,
températures, rayons et événements suivent la physique réelle.*
