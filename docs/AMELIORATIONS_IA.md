# Améliorations réalisées avec l'IA générative (Partie 4, étape 6)

Pour chaque amélioration : le prompt, la proposition générée, la version intégrée et le fonctionnement.
Les prompts ci-dessous correspondent aux demandes ayant servi à produire ce code ; si vous avez utilisé
d'autres formulations pendant votre propre travail, remplacez-les par vos prompts réels.

---

## 1. Mode sombre persistant

**Prompt :** « Ajoute un bouton de mode sombre dans la barre de navigation Bootstrap 5.3 de mon site statique.
Le choix doit être mémorisé, suivre par défaut la préférence du système, éviter le flash blanc au chargement et
ne pas casser Select2 ni l'impression du devis. »

**Proposition générée :** un script qui pose l'attribut `data-bs-theme` sur `<html>` et enregistre le choix dans `localStorage`.

**Version intégrée :** `js/theme.js` (chargé dans le `<head>`), un bouton `#btnTheme` dans chaque navbar,
et des surcharges Select2 en mode sombre dans `css/custom.css`. L'impression force le devis en noir sur blanc.

**Fonctionnement :** Bootstrap 5.3 redéfinit ses variables CSS selon `data-bs-theme`. Le script est exécuté avant
l'affichage du `<body>` ; le bouton n'est branché qu'après `DOMContentLoaded`, quand il existe dans la page.

## 2. Remise dégressive et contrôle des dates dans le devis

**Prompt :** « Dans mon devis, applique 10 % de remise à partir de 7 jours et 15 % à partir de 14 jours. Affiche la ligne
de remise seulement si elle existe. Interdis une date de début située dans le passé. »

**Proposition générée :** une fonction `tauxRemise(jours)` et un test sur la date du jour.

**Version intégrée :** `tauxRemise()` et `majDevis()` dans `js/devis.js` ; `verifierPasse` dans `Outils.validerReservation()`
(`js/common.js`) ; attribut `min` sur les champs de date.

**Fonctionnement :** à chaque modification du formulaire, le devis recalcule `brut = prix × jours`, la remise arrondie
à deux décimales, puis `total = brut − remise`. La date du jour est calculée en heure locale pour éviter un décalage UTC.

## 3. Apparition progressive des cartes

**Prompt :** « Fais apparaître les cartes avec un léger fondu quand elles entrent dans l'écran, sans bibliothèque,
en respectant `prefers-reduced-motion`, et sans jamais masquer du contenu à l'impression. »

**Proposition générée :** un `IntersectionObserver` qui ajoute une classe CSS.

**Version intégrée :** `js/animations.js` et les classes `.reveal` / `.visible` dans `css/custom.css`, avec un
correctif `@media print` qui force l'affichage des éléments.

**Fonctionnement :** les éléments `.reveal` démarrent transparents et décalés de 24 px. Quand l'observateur les voit
entrer dans la fenêtre, il ajoute `.visible` (transition CSS) puis cesse de les observer.
