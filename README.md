# Géosons, site Jekyll

Reconstruction de **geosons.fr**, le blog des milieux sonores (2021-2024), qui tournait sous WordPress avec le thème OceanWP et Elementor. Le contenu a été récupéré depuis les captures de la Wayback Machine et les sauvegardes de `archives_anciens_sites/4_Geosons_2021-2024/`.

Toutes les adresses de l’ancien site sont conservées (`/collecsons/`, `/numero-1-paysages-sonores/`, `/au-clouet-carantec/`…) : les liens qui circulent encore continueront de fonctionner.

## Arborescence

| Dossier / fichier | Contenu |
|---|---|
| `index.html` | Accueil (Geosons, Collec’sons, Le Mag’, les 5 numéros) |
| `collecsons.html` | Liste des Collec’sons, filtre par lieu, « Comment contribuer ? » |
| `_mag/` | Les cinq numéros du Mag’ (un fichier Markdown par numéro) |
| `_posts/` | Les Collec’sons (`categories: [collecsons]`) et les articles des élèves (`[sya22]`, `[sya23]`) |
| `categorie/` | Pages listant les travaux de classe SYA 2022 et 2023 |
| `carte.html`, `_data/carte.json` | La carte « Au fil des sons » (47 points issus de la sauvegarde uMap) |
| `_ecoacoustique/`, `ecoacoustique.html` | Le module Écoacoustique de SYA 2021-22 (d’après les documents Word du cours) |
| `illustrations.md`, `ressources-educatives.md`, `politique-de-confidentialite.md` | Pages simples |
| `_data/navigation.yml` | Menu de la colonne de gauche |
| `assets/css/geosons.css` | Toute la mise en forme (couleurs OceanWP / Elementor en tête de fichier) |
| `assets/img/` | `site/` (logo, portrait), `mag/` (vignettes des numéros), `posts/<article>/` (photos) |
| `assets/audio/` | Les enregistrements des Collec’sons (à remettre, voir plus bas) |

## Ajouter une Collec’son

Créer `_posts/AAAA-MM-JJ-titre-court.md` :

```markdown
---
title: "Au bord de l’Ille, Rennes"
date: 2025-03-14 18:00:00 +0100
categories: [collecsons]
contributeur: "Prénom Nom"
lieu: "Bretagne"
audio: /assets/audio/au-bord-de-l-ille.m4a
image: /assets/img/posts/au-bord-de-l-ille/photo.jpg
---
Texte facultatif (poème, impressions, croquis…).
```

Déposer le son dans `assets/audio/` et la photo dans `assets/img/posts/au-bord-de-l-ille/`. La page Collec’sons se met à jour toute seule, et le filtre par lieu reprend la valeur de `lieu`.

## Les enregistrements audio

La Wayback Machine n’a pas conservé les fichiers son (`.m4a`, `.wav`). Chaque Collec’son garde dans son en-tête le nom du fichier d’origine (`audio: /assets/audio/Nimes2004.m4a`) : il suffit de déposer le fichier portant ce nom dans `assets/audio/` pour que le lecteur réapparaisse. Tant qu’il manque, la page affiche « Enregistrement à remettre en ligne ».

La liste complète des sons attendus est dans `tools/sons-attendus.txt`.

## Les photos

La Wayback Machine n’a conservé que les images de la page d’accueil. Les photos retrouvées viennent des sauvegardes locales et du recueil `Essais.docx` (études des élèves de SYA 2022). Les autres sont listées dans `tools/images-manquantes.txt` avec le chemin attendu : une photo déposée à ce chemin réapparaît automatiquement. En attendant, l’emplacement est simplement masqué.

## Voir le site en local

```bash
cd site_geosons
JEKYLL_NO_BUNDLER_REQUIRE=true jekyll serve
```

puis ouvrir http://localhost:4000/geosons/. (La variable évite de passer par le `Gemfile`, qui décrit l’environnement GitHub Pages.)

## Publier sur GitHub Pages

Le site est construit et publié par GitHub Actions (`.github/workflows/pages.yml`) à chaque envoi sur la branche `main`, avec Jekyll 4 (même version que l’aperçu local).

1. Créer un dépôt GitHub `geosons` et y pousser ce dossier.
2. Dans *Settings → Pages*, choisir **Source : GitHub Actions**.
3. Le site est servi sous le domaine du site principal : **https://www.marieleapouliquen.com/geosons/** (l’adresse de base est réglée automatiquement par le workflow).
4. Le domaine **geosons.fr** n’est plus enregistré (vérifié le 7 décembre 2026). Pour le reprendre : le réenregistrer chez un registraire, puis ajouter un fichier `CNAME` contenant `geosons.fr`, renseigner le domaine dans *Settings → Pages*, et chez le registraire faire pointer `geosons.fr` vers GitHub Pages (enregistrements A vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, et un CNAME `www` vers `marieleapouliquen.github.io`).
