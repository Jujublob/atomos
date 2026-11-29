# ATOMOS · Chambre de réaction atomique

Simulateur de réactions chimiques à l'échelle atomique, en un seul fichier HTML.
Visualisation 3D temps réel (Three.js) : nuage électronique, noyau, nucléons, quarks et gluons.

## Lancer

Ouvrir `index.html` dans un navigateur compatible WebGL2 (connexion requise :
Three.js, polices et recherches Wikipédia/PubChem sont chargées en ligne).

Aucun serveur ni build nécessaire — tout est dans le fichier.

## Fonctionnalités

- **Table périodique complète** (118 éléments) : injection d'atomes dans la chambre de réaction
- **Chimie en direct** : détection des liaisons covalentes / polaires / ioniques, transfert
  d'électrons, électrons libres, valences non saturées (⚠)
- **Géométrie VSEPR** des molécules assemblées
- **Fiche élément** : Z, masse, protons/neutrons/électrons, charge, valence,
  électronégativité (Pauling), énergie de liaison par nucléon (formule semi-empirique
  de Bethe-Weizsäcker), configuration électronique
- **Recherche en ligne** de la molécule détectée (Wikipédia FR, repli PubChem)
- **Zoom multi-échelle** : de l'atome aux quarks, avec étiquette d'échelle dynamique
- **Composés impossibles refusés** : un atome qui ne peut trouver aucun partenaire
  (valence libre nulle part dans la chambre) n'est pas créé, et aucune molécule
  homoatomique ne dépasse sa taille réelle maximale (O₃, N₂, C₆₀, S₈…) — un composé
  du type O₉₉ ne peut donc jamais se former
- **Glisser-déposer** : attrapez un atome pour le déplacer ; lâchez-le près d'un autre
  pour tenter de forcer une liaison (la valence des autres liaisons se redistribue)
- **Persistance** : la chambre est restaurée au rechargement (localStorage)
- **Capture d'écran**, 3 spectres de couleurs, rotation automatique

## Contrôles

| Action | Contrôle |
|---|---|
| Tourner / déplacer / zoomer | Glisser · clic droit · molette (vers le curseur) |
| Déplacement clavier | ZQSD·WASD ou flèches |
| Sélectionner un atome | Clic (simple) |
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

## Crédits

Créateurs : **Claude · Qwen · DeepSeek · Mistral · Jujublob**
