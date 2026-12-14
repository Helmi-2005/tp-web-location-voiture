/* ==========================================================
   AUTO RENT — Outils partagés (Parties 3 et 4)
   Objet global "Outils" : expressions régulières, calcul des jours,
   formatage, validation de la réservation, traduction DataTables.
   ========================================================== */
const Outils = {

    REGEX_EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    REGEX_TEL: /^[0-9+\s().-]{8,20}$/,

    // Date du jour au format AAAA-MM-JJ (fuseau horaire local)
    aujourdhui: function () {
        const d = new Date();
        return d.getFullYear() + "-" +
            String(d.getMonth() + 1).padStart(2, "0") + "-" +
            String(d.getDate()).padStart(2, "0");
    },

    // Nombre de jours de location (minimum 1) ; null si les dates sont incohérentes
    nombreJours: function (debut, fin) {
        const ms = new Date(fin) - new Date(debut);
        if (isNaN(ms) || ms < 0) return null;
        return Math.max(1, Math.round(ms / 86400000));
    },

    // 1200 -> "1 200 DT"
    formaterDT: function (montant) {
        return montant.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " DT";
    },

    // "2026-12-14" -> "14/12/2026"
    formaterDate: function (iso) {
        return iso.split("-").reverse().join("/");
    },

    // Valide les champs d'une réservation. Retourne un message d'erreur ("" si tout est valide).
    validerReservation: function (c) {
        if (c.nom.trim().length < 3) return "Veuillez saisir votre nom et prénom (3 caractères minimum).";
        if (c.email.trim() === "") return "Veuillez saisir votre email.";
        if (!Outils.REGEX_EMAIL.test(c.email.trim())) return "L'adresse email n'est pas valide (exemple : nom@domaine.tn).";
        if (c.telephone.trim() === "") return "Veuillez saisir votre téléphone.";
        if (!Outils.REGEX_TEL.test(c.telephone.trim())) return "Le numéro de téléphone n'est pas valide.";
        if (!c.categorie) return "Veuillez sélectionner une catégorie.";
        if (!c.voiture) return "Veuillez sélectionner une voiture.";
        if (!c.dateDebut || !c.dateFin) return "Veuillez sélectionner les dates de début et de fin.";
        if (c.verifierPasse && c.dateDebut < Outils.aujourdhui()) return "La date de début ne peut pas être dans le passé.";
        if (Outils.nombreJours(c.dateDebut, c.dateFin) === null) return "La date de fin doit être supérieure ou égale à la date de début.";
        return "";
    },

    // Textes français de DataTables (évite une dépendance réseau supplémentaire)
    languageDataTables: {
        search: "Rechercher :",
        lengthMenu: "Afficher _MENU_ véhicules",
        info: "Véhicules _START_ à _END_ sur _TOTAL_",
        infoEmpty: "Aucun véhicule à afficher",
        infoFiltered: "(filtrés sur _MAX_ au total)",
        zeroRecords: "Aucun véhicule ne correspond à la recherche",
        emptyTable: "Aucune donnée disponible",
        paginate: { first: "Premier", previous: "Précédent", next: "Suivant", last: "Dernier" }
    }
};
