/* ==========================================================
   AUTO RENT — Partie 4 : réservation, devis dynamique et impression
   - listes Select2 dépendantes alimentées par le CSV
   - récapitulatif (devis) mis à jour en direct
   - amélioration IA n°2 : remise dégressive selon la durée
   - impression via window.print() + @media print (css/custom.css)
   ========================================================== */

// Amélioration IA n°2 : -10 % à partir de 7 jours, -15 % à partir de 14 jours
function tauxRemise(jours) {
    if (jours >= 14) return 0.15;
    if (jours >= 7) return 0.10;
    return 0;
}

$(async function () {
    const $cat = $("#categorie");
    const $voit = $("#voiture");
    const TIRET = "—";
    let vehicules = [];

    $("#dateDebut").attr("min", Outils.aujourdhui());
    $("#dvDate").text(Outils.formaterDate(Outils.aujourdhui()));

    // Chargement des données (CSV)
    try {
        vehicules = await chargerVehicules();
    } catch (erreur) {
        $("#erreur").removeClass("d-none").text(messageErreurChargement(erreur));
        return;
    }

    /* ---- Select2 + catégories générées depuis le CSV ---- */
    [...new Set(vehicules.map(function (v) { return v.category; }))].sort().forEach(function (cat) {
        $cat.append($("<option>").val(cat).text(cat));
    });
    const reglages = { theme: "bootstrap-5", width: "100%", allowClear: true };
    $cat.select2($.extend({}, reglages, { placeholder: "Choisir une catégorie" }));
    $voit.select2($.extend({}, reglages, { placeholder: "Choisissez d'abord une catégorie" }));

    /* ---- Listes dépendantes : les véhicules indisponibles sont affichés mais non sélectionnables ---- */
    $cat.on("change", function () {
        const categorie = $cat.val();
        $voit.empty().append("<option></option>");
        vehicules.filter(function (v) { return v.category === categorie; }).forEach(function (v) {
            $voit.append($("<option>").val(v.id).prop("disabled", !v.available)
                .text(v.brand + " " + v.model + " — " + v.pricePerDay + " DT/jour" + (v.available ? "" : " (indisponible)")));
        });
        $voit.prop("disabled", !categorie).val(null).trigger("change");
    });

    /* ---- Utilitaires ---- */
    function lireFormulaire() {
        return {
            nom: $("#nom").val(), email: $("#email").val(), telephone: $("#telephone").val(),
            categorie: $cat.val(), voiture: $voit.val(),
            dateDebut: $("#dateDebut").val(), dateFin: $("#dateFin").val(),
            verifierPasse: true
        };
    }

    function afficher(texte, type) {
        const $m = $("#message");
        if (!texte) { $m.addClass("d-none").text(""); return; }
        $m.attr("class", "alert alert-" + type + " mt-3").text(texte);
    }

    // Met à jour le devis à partir des champs du formulaire (aperçu en direct)
    function majDevis() {
        const c = lireFormulaire();
        const v = vehicules.find(function (x) { return x.id === Number(c.voiture); });
        const jours = c.dateDebut && c.dateFin ? Outils.nombreJours(c.dateDebut, c.dateFin) : null;

        $("#dvNom").text(c.nom.trim() || TIRET);
        $("#dvEmail").text(c.email.trim() || TIRET);
        $("#dvTel").text(c.telephone.trim() || TIRET);
        $("#dvCategorie").text(c.categorie || TIRET);
        $("#dvVehicule").text(v ? v.brand + " " + v.model + " (" + v.power + " CV)" : TIRET);
        $("#dvDu").text(c.dateDebut ? Outils.formaterDate(c.dateDebut) : TIRET);
        $("#dvAu").text(c.dateFin ? Outils.formaterDate(c.dateFin) : TIRET);
        $("#dvJours").text(jours !== null ? jours : TIRET);
        $("#dvPrixJour").text(v ? Outils.formaterDT(v.pricePerDay) : TIRET);

        if (v && jours !== null) {
            const brut = v.pricePerDay * jours;
            const taux = tauxRemise(jours);
            const remise = Math.round(brut * taux * 100) / 100;
            $("#dvLigneRemise").toggleClass("d-none", taux === 0);
            $("#dvRemise").text("− " + Outils.formaterDT(remise) + " (" + Math.round(taux * 100) + " %)");
            $("#dvTotal").text(Outils.formaterDT(brut - remise));
        } else {
            $("#dvLigneRemise").addClass("d-none");
            $("#dvTotal").text(TIRET);
        }
    }

    // Toute modification invalide le devis déjà généré : il faut le régénérer avant d'imprimer
    function invalider() {
        $("#btnImprimer").prop("disabled", true);
        $("#dvNumero").text(TIRET);
        afficher("", "");
    }

    /* ---- Événements ---- */
    $("#formDevis").on("input change", function () {
        $("#dateFin").attr("min", $("#dateDebut").val() || Outils.aujourdhui());
        majDevis();
        invalider();
    });

    $("#formDevis").on("submit", function (event) {
        event.preventDefault();
        const erreur = Outils.validerReservation(lireFormulaire());
        if (erreur) {
            invalider();
            afficher(erreur, "danger");
            return;
        }
        const numero = "DV-" + Outils.aujourdhui().replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 900) + 100);
        $("#dvNumero").text(numero);
        $("#btnImprimer").prop("disabled", false);
        afficher("Devis " + numero + " généré. Vous pouvez l'imprimer.", "success");
    });

    // Le reset natif ne met pas à jour l'affichage de Select2 : on le fait nous-mêmes
    $("#formDevis").on("reset", function () {
        setTimeout(function () {
            $cat.val(null).trigger("change");
            majDevis();
            invalider();
        }, 0);
    });

    $("#btnImprimer").on("click", function () { window.print(); });

    /* ---- Pré-sélection depuis le catalogue : devis.html?id=12 ---- */
    const idUrl = Number(new URLSearchParams(location.search).get("id"));
    const choisi = vehicules.find(function (v) { return v.id === idUrl && v.available; });
    if (choisi) {
        $cat.val(choisi.category).trigger("change");
        $voit.val(choisi.id).trigger("change");
    }
    majDevis();
});
