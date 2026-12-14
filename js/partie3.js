/* ==========================================================
   AUTO RENT — Partie 3 : Select2 + DataTables + listes dépendantes
   Dépend de : jQuery, Select2, DataTables, js/common.js
   ========================================================== */
$(function () {

    /* ---- 1) Lire les véhicules depuis le tableau HTML (AVANT DataTables,
              car DataTables retire du DOM les lignes des autres pages) ---- */
    const vehicules = [];
    $("#tableCatalogue tbody tr").each(function () {
        const cellules = $(this).children("td");
        vehicules.push({
            id: vehicules.length + 1,
            categorie: cellules.eq(0).text().trim(),
            nom: cellules.eq(1).text().trim(),
            prix: Number($(this).data("prix"))   // attribut data-prix de la ligne
        });
    });

    /* ---- 2) DataTables : recherche, tri et pagination ---- */
    $("#tableCatalogue").DataTable({
        language: Outils.languageDataTables,
        pageLength: 3,
        lengthMenu: [3, 5, 10]
    });

    /* ---- 3) Select2 sur les deux listes ---- */
    [...new Set(vehicules.map(function (v) { return v.categorie; }))].forEach(function (cat) {
        $("#categorie").append($("<option>").val(cat).text(cat));
    });
    const reglages = { theme: "bootstrap-5", width: "100%", allowClear: true };
    $("#categorie").select2($.extend({}, reglages, { placeholder: "Choisir une catégorie" }));
    $("#voiture").select2($.extend({}, reglages, { placeholder: "Choisissez d'abord une catégorie" }));

    $("#dateDebut").attr("min", Outils.aujourdhui());

    /* ---- 4) Listes dépendantes : catégorie -> véhicules de cette catégorie ---- */
    $("#categorie").on("change", function () {
        const categorie = $(this).val();
        const $voiture = $("#voiture").empty().append("<option></option>");
        vehicules.filter(function (v) { return v.categorie === categorie; }).forEach(function (v) {
            $voiture.append($("<option>").val(v.id).attr("data-prix", v.prix)
                .text(v.nom + " — " + v.prix + " DT/jour"));
        });
        $voiture.prop("disabled", !categorie).val(null).trigger("change");
    });

    /* ---- 5) Véhicule choisi -> prix journalier récupéré automatiquement ---- */
    $("#voiture").on("change", function () {
        const prix = $(this).find(":selected").data("prix");
        $("#prixJournalier").val(prix ? Outils.formaterDT(prix) : "");
        $("#prixTotal").val("");
    });

    /* ---- Affichage des messages (alertes Bootstrap) ---- */
    function afficher(texte, type) {
        $("#message").attr("class", "alert alert-" + type + " mt-3").text(texte);
    }

    function lireFormulaire() {
        return {
            nom: $("#nom").val(), email: $("#email").val(), telephone: $("#telephone").val(),
            categorie: $("#categorie").val(), voiture: $("#voiture").val(),
            dateDebut: $("#dateDebut").val(), dateFin: $("#dateFin").val(),
            verifierPasse: true
        };
    }

    /* ---- 6) Calcul du prix : jours × prix journalier ---- */
    function calculer() {
        const c = lireFormulaire();
        const prix = $("#voiture").find(":selected").data("prix");
        if (!prix || !c.dateDebut || !c.dateFin) {
            afficher("Sélectionnez une voiture et les deux dates pour calculer le prix.", "danger");
            return false;
        }
        const jours = Outils.nombreJours(c.dateDebut, c.dateFin);
        if (jours === null) {
            afficher("La date de fin doit être supérieure ou égale à la date de début.", "danger");
            return false;
        }
        $("#prixTotal").val(Outils.formaterDT(jours * prix));
        afficher(jours + " jour(s) × " + prix + " DT/jour", "info");
        return true;
    }

    $("#btnCalculer").on("click", calculer);

    /* ---- 7) Validation à l'envoi ---- */
    $("#formReservation").on("submit", function (event) {
        event.preventDefault();
        const erreur = Outils.validerReservation(lireFormulaire());
        if (erreur) {
            afficher(erreur, "danger");
            return;
        }
        if (calculer()) {
            afficher("Réservation validée avec succès. Total : " + $("#prixTotal").val(), "success");
        }
    });
});
