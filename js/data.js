/* ==========================================================
   AUTO RENT — Partie 4 : lecture du fichier CSV
   vehicles.csv -> fetch() -> texte -> tableau d'objets JavaScript
   NB : fetch() ne fonctionne pas en ouvrant la page par double-clic
   (protocole file://) : il faut un serveur local (voir README.md).
   ========================================================== */
const CHEMIN_CSV = "data/vehicles.csv";

// Découpe une ligne CSV en champs (gère les valeurs entre guillemets)
function decouperLigneCSV(ligne) {
    const champs = [];
    let courant = "";
    let entreGuillemets = false;
    for (const caractere of ligne) {
        if (caractere === '"') {
            entreGuillemets = !entreGuillemets;
        } else if (caractere === "," && !entreGuillemets) {
            champs.push(courant);
            courant = "";
        } else {
            courant += caractere;
        }
    }
    champs.push(courant);
    return champs.map(function (champ) { return champ.trim(); });
}

// Transforme le texte CSV en tableau d'objets (la 1re ligne contient les noms de colonnes)
function parserCSV(texte) {
    const lignes = texte.replace(/^\uFEFF/, "").split(/\r?\n/).filter(function (l) { return l.trim() !== ""; });
    const entetes = decouperLigneCSV(lignes.shift());
    return lignes.map(function (ligne) {
        const valeurs = decouperLigneCSV(ligne);
        const objet = {};
        entetes.forEach(function (entete, i) { objet[entete] = valeurs[i]; });
        return objet;
    });
}

// Charge les véhicules et convertit les types (nombres, booléen)
async function chargerVehicules() {
    const reponse = await fetch(CHEMIN_CSV);
    if (!reponse.ok) throw new Error("fichier introuvable, HTTP " + reponse.status);
    const lignes = parserCSV(await reponse.text());
    return lignes.map(function (l) {
        return {
            id: Number(l.id),
            category: l.category,
            brand: l.brand,
            model: l.model,
            power: Number(l.power),
            pricePerDay: Number(l.pricePerDay),
            available: l.available === "true"
        };
    });
}

// Message d'erreur lisible si le CSV ne peut pas être chargé
function messageErreurChargement(erreur) {
    const conseil = location.protocol === "file:"
        ? " La page est ouverte en file:// : lancez un serveur local (python -m http.server) puis ouvrez http://localhost:8000."
        : "";
    return "Impossible de charger " + CHEMIN_CSV + " (" + erreur.message + ")." + conseil;
}
