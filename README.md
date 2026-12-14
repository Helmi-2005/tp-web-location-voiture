# Mini-projet de location de voitures

TP *Programmation Web* — ENET'Com Sfax.

**Membres du groupe :** Helmi Adouini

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

```text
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
