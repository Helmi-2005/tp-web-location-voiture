/* ==========================================================
   AUTO RENT — Partie 4 : catalogue alimenté par le fichier CSV
   vehicles.csv -> JavaScript -> lecture des données -> DataTables
   ========================================================== */
$(async function () {
    try {
        const vehicules = await chargerVehicules();   // js/data.js

        // Résumé au-dessus du tableau
        const disponibles = vehicules.filter(function (v) { return v.available; }).length;
        $("#resume").text(vehicules.length + " véhicules (" + disponibles + " disponibles), chargés depuis " + CHEMIN_CSV + ".");

        // Liste des catégories du filtre : générée à partir des données
        [...new Set(vehicules.map(function (v) { return v.category; }))].sort().forEach(function (cat) {
            $("#filtreCategorie").append($("<option>").val(cat).text(cat));
        });
        $("#filtreCategorie").select2({ theme: "bootstrap-5", width: "100%" });

        // Génération du tableau : DataTables reçoit directement le tableau d'objets
        const table = $("#tableVehicules").DataTable({
            data: vehicules,
            language: Outils.languageDataTables,
            pageLength: 10,
            order: [[0, "asc"]],
            columns: [
                { data: "id" },
                { data: "category" },
                { data: "brand" },
                { data: "model" },
                // render : texte affiché ("display") différent de la valeur utilisée pour trier/filtrer
                { data: "power", render: function (d, type) { return type === "display" ? d + " CV" : d; } },
                { data: "pricePerDay", render: function (d, type) { return type === "display" ? d + " DT" : d; } },
                {
                    data: "available",
                    render: function (d, type) {
                        if (type !== "display") return d ? "Disponible" : "Indisponible";
                        return d ? '<span class="badge text-bg-success">Disponible</span>'
                                 : '<span class="badge text-bg-secondary">Indisponible</span>';
                    }
                },
                {
                    data: null, orderable: false, searchable: false,
                    render: function (d, type, ligne) {
                        return ligne.available
                            ? '<a class="btn btn-sm btn-primary" href="devis.html?id=' + ligne.id + '">Réserver</a>'
                            : '<button class="btn btn-sm btn-outline-secondary" disabled>Réserver</button>';
                    }
                }
            ]
        });

        // Filtre personnalisé : disponibilité + prix maximum
        $.fn.dataTable.ext.search.push(function (settings, data, index, ligne) {
            if (settings.nTable.id !== "tableVehicules") return true;
            const prixMax = parseFloat($("#prixMax").val());
            if ($("#dispoSeulement").is(":checked") && !ligne.available) return false;
            if (!isNaN(prixMax) && ligne.pricePerDay > prixMax) return false;
            return true;
        });

        // Filtre par catégorie (recherche exacte sur la colonne 1)
        $("#filtreCategorie").on("change", function () {
            table.column(1).search(this.value ? "^" + this.value + "$" : "", true, false).draw();
        });
        $("#prixMax, #dispoSeulement").on("input change", function () { table.draw(); });

    } catch (erreur) {
        $("#resume").text("");
        $("#erreur").removeClass("d-none").text(messageErreurChargement(erreur));
    }
});
