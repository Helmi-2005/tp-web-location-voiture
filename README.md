# Auto Rent — Mini-projet de location de voitures

Site web **statique** (aucun serveur, aucune base de données) pour une agence de location de voitures.
Projet évolutif réalisé dans le cadre du TP *Programmation Web* — ENET'Com Sfax.
Chaque version enrichit la précédente.

**Membres du groupe :** Nom Prénom 1 — Nom Prénom 2 *(à remplacer par vos noms avant le dépôt)*

## Technologies et bibliothèques

| Domaine | Outils |
|---|---|
| Structure et style | HTML5 sémantique, CSS3 (Flexbox, `@media`), Bootstrap 5.3.3 |
| Logique client | JavaScript vanilla (DOM, événements, `fetch`) |
| Bibliothèques | jQuery 3.7.1, Select2 4.1.0-rc.0 (+ thème Bootstrap 5), DataTables 1.13.8 |
| Données | `data/vehicles.csv` (52 véhicules) |
| Outils | Git / GitHub, IA générative |

Les bibliothèques sont chargées par CDN : une connexion Internet est nécessaire pour les versions 2, 3 et 4.

## Architecture

```
location-voiture/
├── index.html          Partie 1 : HTML5 + CSS3 + JavaScript pur
├── index2.html         Partie 2 : Bootstrap (grid, cards, carousel, formulaire)
├── index3.html         Partie 3 : Select2 + DataTables + listes dépendantes (page d'accueil du site final)
├── catalogue.html      Partie 4 : catalogue alimenté par le CSV (52 véhicules)
├── devis.html          Partie 4 : réservation, devis dynamique et impression
├── contact.html        Partie 4 : formulaire de contact validé en JavaScript
├── style.css           styles de la Partie 1
├── script.js           JavaScript de la Partie 1 (réutilisé par index2.html)
├── css/custom.css      styles des pages Bootstrap (+ @media print, mode sombre, animation)
├── js/
│   ├── common.js       outils partagés (validation, calcul des jours, formats, DataTables FR)
│   ├── data.js         lecture et conversion du CSV
│   ├── partie3.js      Select2, DataTables, listes dépendantes (index3.html)
│   ├── catalogue.js    DataTable alimentée par le CSV + filtres
│   ├── devis.js        devis dynamique, remise, impression
│   ├── contact.js      validation du formulaire de contact
│   ├── theme.js        amélioration IA n°1 : mode sombre
│   └── animations.js   amélioration IA n°3 : apparition progressive
├── data/vehicles.csv   id,category,brand,model,power,pricePerDay,available
├── images/             citadine / berline / commerciale (+ bannières du carousel)
└── docs/AMELIORATIONS_IA.md
```

## Fonctionnalités par partie

1. **Partie 1** — page complète : navigation par ancres, catégories, catalogue, formulaire de réservation,
   calcul du prix (`jours × prix journalier`) et validation (nom, email valide, téléphone, dates…).
2. **Partie 2** — mêmes fonctionnalités avec Bootstrap : navbar responsive, grille `row-cols`, cards, carousel, formulaire en `row` / `col-md-*`.
3. **Partie 3** — catalogue en DataTable (recherche, tri, pagination), listes Select2, liste des véhicules
   filtrée selon la catégorie, prix journalier récupéré automatiquement.
4. **Partie 4** — catalogue chargé depuis le CSV avec filtres (catégorie, prix max, disponibilité), bouton
   « Réserver » qui pré-remplit le devis, devis dynamique imprimable (`window.print()` + `@media print`),
   page Contact validée, trois améliorations assistées par l'IA (voir `docs/AMELIORATIONS_IA.md`).

## Lancer le projet en local

- **`index.html` et `index2.html`** : double-clic sur le fichier (`index2.html` a besoin d'Internet pour Bootstrap).
- **`index3.html`, `catalogue.html`, `devis.html`, `contact.html`** : `fetch()` est bloqué en `file://`,
  il faut donc un petit serveur local. Dans le dossier du projet :

  ```bash
  python -m http.server 8000
  ```

  puis ouvrir <http://localhost:8000/index3.html> (ou l'extension **Live Server** de VS Code).
- **En ligne** : GitHub Pages (Settings → Pages → branche `main`, dossier `/root`) fournit un serveur gratuit.

## Scénarios de test

| Page | Test | Résultat attendu |
|---|---|---|
| `index.html` | Clio, du 10/01 au 13/01, clic sur « Calculer le prix » | 3 jours × 120 = **360 DT** |
| `index.html` | « Réserver » avec un email `abc` | message « adresse email n'est pas valide » |
| `index.html` | date de fin avant la date de début | message d'erreur sur les dates |
| `index2.html` | réduire la fenêtre sous 768 px | cartes en colonne, menu burger |
| `index3.html` | choisir « Berline » | la liste des voitures ne propose que Peugeot 508 et Passat |
| `catalogue.html` | cocher « Disponibles uniquement », prix max 130 | seuls les véhicules disponibles ≤ 130 DT |
| `devis.html` | 8 jours avec une Clio | remise de 10 % : 960 − 96 = **864 DT** |
| `devis.html` | « Imprimer le devis » puis aperçu avant impression | seul le devis apparaît, en noir sur blanc |
| `contact.html` | envoyer le formulaire vide | cinq erreurs affichées sous les champs |

## Publication sur GitHub

```bash
git init
git add .
git commit -m "TP Développement Web - Version complète"
git branch -M main
git remote add origin https://github.com/<VOTRE_COMPTE>/<VOTRE_DEPOT>.git
git push -u origin main
```

Le dépôt doit être **public**. Pensez aussi à renseigner l'URL de GitHub Pages en haut de ce README.
