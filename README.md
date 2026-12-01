# ATOMOS · Chambre de réaction atomique

Simulateur de réactions chimiques à l'échelle atomique, en un seul fichier HTML.
Visualisation 3D temps réel (Three.js) : nuage électronique, noyau, nucléons, quarks et gluons.

Le dépôt contient **quatre applications indépendantes** :

| Fichier | Application | Échelle |
|---|---|---|
| `index.html` | **ATOMOS** — chambre de réaction atomique | atome → quarks |
| `cellula.html` | **CELLULA** — atelier du vivant | 1 µm → cellules, bactéries, virus |
| `fabrica.html` | **FABRICA** — atelier technologique | voxel de 5 cm → objets du quotidien |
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
- **Moteur d'énergie v2 sans gabarit** : AUCUNE molécule n'est encodée — le
  moteur `greedyE` construit la connectivité pour n'importe quelle composition
  par sélection gloutonne par catégories (0 fusion de composants, 1 hétéro
  intra, 2 homo intra, 3 upgrades π légères période 2, 4 H de remplissage,
  5 ponts σ lourds pénalisés, 6 upgrades π lourdes, 7 protonation, 12 ponts
  légers de cycles tendus), avec budget de saturation Wt = (Σcap − nH)/2 et
  plafond d'ordre 3. Benzène, S₈, cubane, octanitrocubane, coronène, C₆₀,
  caféine… se forment automatiquement, sans aucune table par molécule
- **Hypervalence calculée** (octet expansé, période ≥ 3, ligands χ ≥ 3,1 :
  F, O, Cl) : l'antimoine forme SbF₅ et l'hexafluoroantimonate SbF₆⁻ (charge
  formelle FC = ve − 2·dp − liaisons), comme SF₆, PF₅/PF₆⁻, SiF₆²⁻, IF₇,
  XeF₂/XeF₄/XeF₆ ; **protonation des doublets non liants** : NH₄⁺, H₃O⁺,
  H₂F⁺, PH₄⁺, SbH₄⁺ ; la bipyramide pentagonale VSEPR est générée pour les
  coordinations 7. L'acide fluoroantimonique apparaît comme le vrai **mélange
  d'ions** : SbF₅ + HF, et SbF₆⁻ + H₂F⁺ sont détectés séparément (aucune liaison
  covalente entre les deux ions, seul un vrai contre-ion type Na⁺ se couple au
  réseau). L'hypervalence fonctionne aussi en glisser-forcer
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
- **Physique du diamant corrigée** : le réseau sp³ C₆₄ ne se forme qu'à
  haute pression (≥ 5 GPa) et température modérée (800–5000 K), avec
  éventuellement un reliquat de carbones excédentaires ; à pression ambiante,
  le carbone pur forme des **nappes de graphite** sp²
- **Isotopes** : chaque atome porte son nombre de masse A (±n dans la fiche) ;
  stabilité nucléaire réelle (C-12 stable, C-14/U-235/U-238 longue durée),
  désintégrations α, β⁻, β⁺ calculées avec délais réalistes — les noyaux
  instables se transmutent en temps réel (chaîne U-239 → Np → Pu incluse)
- **Particules élémentaires** (rangée du tableau, entre H et He) : graviton,
  photon, gluon, quarks u/d, électron, positron, neutrino, muon, proton,
  neutron, bosons W, Z et de Higgs — chacune avec sa physique (confinement
  des quarks et assemblage uud/udd en hadrons, annihilation e⁺e⁻ → 2γ,
  désintégrations β, capture d'ions, fission au contact neutron-U/Pu…).
  Glissez-les sur des atomes pour voir le résultat (courant faible u→Z+1,
  d→Z−1 compris)
- **Fusion nucléaire** : bouton ☀ (mode fusion, glisser noyau sur noyau) ou
  automatique au-delà de 4 MK — fusion p+p, ³He+³He, triple alpha, barrière
  coulombienne Z·Z/∛A, bilan ΔE réel (Bethe-Weizsäcker + noyaux de référence)
- **Fission nucléaire** : capture neutronique de ²³⁵U / ²³⁹Pu / ²⁴¹Pu → deux
  fragments maximisant l'énergie de liaison + 2 neutrons éjectés (chaîne en
  chaîne possible)
- **Activation thermique des réactions** : une liaison entre deux molécules
  préexistantes exige T ≥ T_act ≈ 1,55 × énergie de liaison (H₂+O₂ reste
  inertes à 298 K, brûle à 1000 K) ; à l'inverse, dissociation thermique au-
  delà de 6 × T_act, réseaux ioniques fondus au-delà de 20 000 K
- **Géométrie 3D universelle** : VSEPR (domaines électroniques, doublets
  non liants) + relaxation avec **forces angulaires** (chaque paire de liaisons
  d'un même atome ramenée vers l'angle idéal de son hybride : 180°/120°/
  109,5°/90°) + ressorts de longueur + répulsion stérique, pour toute molécule
  — cycles plans automatiques (benzène hexagone régulier, H vers l'extérieur),
  cubane en vrai cube, pas de cas particulier
- **Tableau plein écran** (⛶ ou P) : noms, masses et charges affichés par
  case ; **texte sélectionnable/copiable** dans les panneaux ; légende QCD
  (quarks u/d, gluons) au zoom nucléaire
- **Diamant = phase physique** : à haute pression (≥ 5 GPa) et température
  modérée (800–5000 K) le carbone bascule en hybride sp³ — les liaisons π C=C
  sont défavorisées et le réseau devient tétraédrique 4-régulier (128 liaisons
  σ pour 64 C) ; à pression ambiante le carbone reste sp² (nappes graphitiques,
  liaisons π). Aucun gabarit : la transition émerge des barres T/P
- **Chambres enregistrées** : bouton 💾 dans le panneau Chambre pour nommer et
  conserver plusieurs créations (slots localStorage, date affichée, chargement
  ou suppression d'un clic) ; l'état courant reste en plus restauré
  automatiquement au retour sur le site (autosave)
- **Demi-vies réelles** : Fr-223, At-219, Bi-215, Po-215, Pb-211 (famille
  radioactive de l'actinium), U-239 → Np-239, C-14, Tc-99, K-40, Rn-222,
  Ra-226, Po-210, Pu-238/239, Am-241, Th-232… chacune à sa vraie demi-vie
  (bornée 1–600 s pour rester jouable)
- **Méson π** : une paire quark u+d qui persiste s'hadronise en π (les quarks
  libres n'existent pas — confinement), puis π⁻ → μ⁻ + ν → e⁻ + 2ν
- **Force de Coulomb entre particules** : e⁻/e⁺/μ de signes opposés
  s'attirent, charges de même signe se repoussent, attraction vers les ions de
  charge opposée — l'annihilation e⁺e⁻ se produit désormais naturellement
- **Réaction alcalin + eau** : 2 Na + 2 H₂O → 2 NaOH + H₂ (glisser le métal
  sur l'eau ou l'inverse ; aussi spontanée à T < 2000 K)
- **Mode R pour particules** : tailles physiques réelles (quark ≤10⁻¹⁹ m,
  nucléon 0,84 fm, lepton ponctuel <10⁻¹⁸ m) en échelle réelle
- **Injection en masse accélérée** : clic droit sur un élément du tableau →
  injection progressive de 1 atome toutes les 0,1 s
- **Saisie exacte de T et P au clavier** : clic sur la valeur affichée dans la
  barre T/P → champ de saisie inline (K, °C, °F, mK → TK ; Pa, kPa, MPa, GPa,
  atm, bar…), sliders resynchronisés, `Entrée` valide / `Échap` annule
- **Température en double unité** : la barre T/P affiche « K · °C »
- **Gabarit Caféine** : 8 C + 10 H + 4 N + 2 O exactement dans la chambre →
  la caféine (C₈H₁₀N₄O₂, 1,3,7-triméthylxanthine) s'assemble automatiquement :
  noyau purique planaire réel (hexagone aromatique fusionné au pentagone,
  C4=C5 et C8=N9 Kekulé, deux carbonyles C=O), trois méthyles tétraédriques,
  fusion à 235 °C (509 K) ; dans la réalité la caféine sublime à 178 °C
  avant de bouillir — fenêtre liquide simulée au-delà de la fusion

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

# CELLULA · Atelier du vivant

Deuxième application (`cellula.html`, un seul fichier HTML) : la simulation
descend à l'échelle de la **micrométrie** — 1 voxel = 1 µm, dans une goutte
d'eau de 96 × 40 × 96 µm sans sol (fond = lampe du microscope), gravité quasi
nulle, structures suspendues en flottaison neutre.

On construit de vraies cellules : **membrane** (bicouche lipidique),
**cytoplasme**, **noyau** (ADN), **mitochondries**, **chloroplastes**,
**paroi** (cellulose) pour les végétales, et du **glucose** en nutriment.
Chaque voxel a une composition chimique stœchiométrique réelle.

## Le vivant est simulé, pas décoré

- **Détection de compartiments** (flood-fill) : toute enceinte fermée par une
  membrane ou une paroi devient une cellule — vivante si elle contient un
  noyau et au moins une mitochondrie (animale) ou un chloroplaste (végétale) ;
  une membrane percée fait « fuir » la cellule et la détection disparaît
- **Respiration cellulaire** : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + 2870 kJ,
  avec un rendement réel de **30 ATP par glucose** ; sans O₂ dissous la
  respiration s'arrête, sans glucose les PV chutent et la cellule lyse
- **Photosynthèse** : 6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂, limitée par
  le CO₂ dissous (que les cellules animales libèrent en respirant) et coupée
  sans lumière (bouton ☀)
- **Mitose** : une cellule riche en ATP et glucose peut se diviser (max 24)
- **Bactéries** (max 100) : agents discrets à chimiotactisme — elles remontent
  le gradient vers les voxels de glucose, se scindent au-delà d'un seuil
  d'énergie, et lysent si elles sont infectées
- **Virus** (max 250) : dérive brownienne ; infection par contact avec une
  membrane ou une bactérie, puis cycle lytique (burst de 16-20 virions)
- **Aération du milieu** : O₂/CO₂ dissous s'échangent avec l'atmosphère

## Presets CELLULA

Cellule animale (sphère membrane + noyau + 2 mitochondries + glucose) ·
Cellule végétale (paroi + chloroplastes) · Tissu · Bactérie · Virus ·
Glucose.

## Contrôles CELLULA

| Action | Contrôle |
|---|---|
| Construire / Effacer / Nutriment / Virus | Outils (peindre en glissant) |
| Lumière du microscope | ☀ |
| Taille du pinceau | Curseur |
| Presets | Menu déroulant |
| Pause | `Espace` |

*Limite honnête : 10¹⁵ atomes par organite sont impossibles à simuler dans un
navigateur — CELLULA compte les molécules réellement (Avogadro, 8,55×10⁻¹⁵ mol
de glucose par voxel) mais n'individualise que bactéries et virus.*

---

# FABRICA · Atelier technologique

L'ancienne CELLULA macroscopique devient **FABRICA** (`fabrica.html`) : on
manipule des **voxels de 5 cm** sur un **terrain plat de silicate** de
48 × 48 cellules, extensible jusqu'à 96 × 96 via le bouton ⛰ Terrain.
Chaque voxel a une **vraie composition chimique** (densités réelles, formules
stœchiométriques), et toute la physique découle de cette chimie — comptage
d'Avogadro réel pour l'affichage, combustion équilibrée mol à mol, vrais points
de fusion, vrai budget d'oxygène de la pièce (~1884 mol d'air fermé).

## Matériaux (compositions réelles)

Acier (Fe₁₀₀C₁, ρ 7850) · aluminium · cuivre · or · silicium · verre (SiO₂) ·
bois (cellulose C₆H₁₀O₅) · plastique (PE C₂H₄) · eau · glace · sel (NaCl) ·
acide (HCl aq) · nourriture (glucose C₆H₁₂O₆) · paraffine (C₂₅H₅₂) · graphite ·
rouille (Fe₂O₃) · vapeur · fumée · sol (silicate).

## La chimie est réelle

- **Combustion stœchiométrique** : C₆H₁₀O₅ + 6 O₂ → 6 CO₂ + 5 H₂O ;
  C₂₅H₅₂ + 38 O₂ → 25 CO₂ + 26 H₂O — l'air a un budget O₂ fini,
  les feux s'éteignent sous 5 % d'O₂
- **Métabolisme du chat** : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + 2870 kJ —
  le chat mange, dépense ~2,7 kJ/s, suffoque si O₂ < 13 %, brûle, meurt de faim
- **Acides** : dissolvent l'aluminium (rapide), l'acier (moyen), le cuivre
  (lent) ; l'**or, le verre, le silicium, le carbone et le sol résistent**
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

## Contrôles FABRICA

| Action | Contrôle |
|---|---|
| Construire / Effacer (peindre en glissant) | Outils `1` / `2` |
| Torche (+T) / Gel (−T) / Allumer | Outils `3` / `4` / `5` (répétition en maintien) |
| Taille du pinceau | Curseur (rayon 0–5) |
| Agrandir le terrain (+8 cellules) | ⛰ Terrain |
| Placer un objet | Menu déroulant (se place au curseur) |
| Faire entrer un chat | Bouton 🐈 |
| Pause | `Espace` |

*Limite honnête : 10²⁵ atomes par objet sont impossibles à simuler dans un
navigateur — FABRICA modélise la matière mésocopiquement, mais avec les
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
