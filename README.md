# DetecCheun — Prospection Aigre (16140, 25 km)

Application web progressive (**PWA mobile-first**) dédiée à l'étude cartographique, historique et réglementaire autour d'**Aigre (Charente, 16140)** dans un rayon de **25 km** (`45.8942, 0.0110`).

🔗 **Accès en ligne (GitHub Pages)** : [https://rbiou.github.io/DetecCheun/](https://rbiou.github.io/DetecCheun/)

## Installation sur téléphone (PWA)

- **Android (Chrome / Edge)** : ouvrir le lien puis appuyer sur **« Installer »** dans la barre supérieure (ou menu ⋮ → *Ajouter à l'écran d'accueil*).
- **iOS (Safari)** : ouvrir le lien, appuyer sur l'icône **Partager** (`↑`) puis **« Sur l'écran d'accueil »**.

Le Service Worker met en cache l'application (`deteccheun-shell-v2`) et jusqu'à ~250 tuiles IGN / photos Wikimedia consultées (`deteccheun-tiles-v1`). Un fond vectoriel de secours (hydrographie, forêts ONF, communes, anneaux 5–25 km) reste toujours disponible hors-ligne.

## Fonctionnalités clés

- **Carte plein écran mobile-first** avec barre rapide (`Ortho`, `LiDAR`, `Cassini`, `État-Maj.`, `Cadastre`), boutons tactiles (GPS temps réel avec distance aux zones, rideau de comparaison swipe, mesure A→B, carnet terrain, recentrage) et tiroir inférieur glissant à 3 crans.
- **Comparateur cartographique** : 9 fonds IGN/historiques/OSM + 10 overlays HTTPS (LiDAR HD MNT/MNS/MNH, Estompage HR, Cadastre, RPG 2025, Hydrographie, Forêts, **BRGM 1/50 000 WMTS**), rideau gauche/droite, opacité et 5 préréglages 1-clic.
- **100 zones candidates (`Z001`–`Z100`, 8 sous-secteurs)** avec badges adaptatifs au zoom, filtre par secteur, scoring dynamique par 4 sliders d'époque, 288 micro-toponymes BD TOPO, 126 Monuments Historiques (+ tampon 500 m), 28 sites archéologiques majeurs d'exclusion, 8 forêts ONF et 58 pôles historiques.
- **Guide Minelab Vanquish 440** intégré (onglet dédié **V440** + réglages personnalisés dans chacune des 100 fiches zones, 23 alertes UXO explicites `17 / 112`, comparaison 440 vs 540, profil Custom « Champs Charentais », tableau Target ID `-9..40` 3 tonalités, matrice des 5 sols BRGM).
- **Sources & photos historiques vérifiées** : 617 sources HTTP 200 (Wikipédia FR, POP Mérimée, Wikidata, Archives dép. Charente, IGN, Persée) et 225 photos Wikimedia Commons avec lightbox plein écran, crédits et licences.
- **Carnet terrain local** (`localStorage`) + exports **GPX 1.1**, **GeoJSON** et **JSON**.

## Rappel légal & sécurité

- **Code du patrimoine, art. L.542-1** : l'utilisation d'un détecteur de métaux à des fins de recherche d'objets pouvant intéresser la préhistoire, l'histoire, l'art ou l'archéologie est interdite sans **autorisation préfectorale / DRAC**.
- **Accord écrit du propriétaire** obligatoire sur terrain privé ; forêts publiques ONF et sites archéologiques classés/inscrits exclus.
- **Découverte fortuite (art. L.531-14)** : déclaration immédiate obligatoire.
- **Risque munitions / UXO** : sur les secteurs à score Militaria XXe élevé (`≥ 60/100`), ne jamais manipuler, frapper ni déplacer un objet suspect. Baliser à distance et appeler le **17** ou le **112**.
