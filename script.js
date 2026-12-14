/* ==========================================================
   AUTO RENT — Partie 1 : interactions JavaScript (vanilla)
   - calculerPrix() : Prix total = Nombre de jours × Prix journalier
   - validation du formulaire de réservation (événement "submit")
   Ce script est aussi réutilisé tel quel par index2.html (Bootstrap).
   ========================================================== */

// Affiche un message dans <p id="message"> (type : "erreur" ou "succes")
function afficherMessage(texte, type) {
    var message = document.getElementById("message");
    message.textContent = texte;
    message.className = "message " + (type || "");
}

// Vérifie le format d'un email : texte@domaine.extension
function emailValide(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Vérifie le format d'un téléphone : chiffres, espaces, + ( ) . - (8 à 20 caractères)
function telephoneValide(telephone) {
    return /^[0-9+\s().-]{8,20}$/.test(telephone);
}

// Calcule et affiche le prix de la réservation. Retourne true si le calcul a réussi.
function calculerPrix() {
    var voiture = document.getElementById("voiture").value;   // la valeur = prix journalier
    var dateDebut = document.getElementById("dateDebut").value;
    var dateFin = document.getElementById("dateFin").value;
    var prixTotal = document.getElementById("prixTotal");

    afficherMessage("", "");

    // Vérifier le véhicule et les dates
    if (voiture === "" || dateDebut === "" || dateFin === "") {
        afficherMessage("Veuillez remplir les informations de réservation (voiture et dates).", "erreur");
        return false;
    }

    var debut = new Date(dateDebut);
    var fin = new Date(dateFin);

    // Vérifier la cohérence des dates
    if (fin < debut) {
        afficherMessage("La date de fin doit être supérieure ou égale à la date de début.", "erreur");
        return false;
    }

    // Nombre de jours = différence en millisecondes / millisecondes par jour
    var nombreJours = Math.round((fin - debut) / (1000 * 60 * 60 * 24));

    // Une location d'une seule journée (même date de début et de fin)
    if (nombreJours === 0) {
        nombreJours = 1;
    }

    var prixJournalier = Number(voiture);
    var total = nombreJours * prixJournalier;

    prixTotal.value = total + " DT";
    afficherMessage(nombreJours + " jour(s) × " + prixJournalier + " DT = " + total + " DT", "succes");
    return true;
}

// Événement "change" sur le nom : contrôle immédiat dès que le champ perd le focus
document.getElementById("nom").addEventListener("change", function () {
    var nom = this.value.trim();
    if (nom.length < 3) {
        afficherMessage("Le nom doit contenir au moins 3 caractères.", "erreur");
    } else {
        afficherMessage("", "");
    }
    console.log("Nom saisi :", nom);
});

// Validation complète à l'envoi du formulaire
document.getElementById("reservationForm").addEventListener("submit", function (event) {

    event.preventDefault();   // empêche le rechargement de la page

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var telephone = document.getElementById("telephone").value.trim();
    var categorie = document.getElementById("categorie").value;
    var voiture = document.getElementById("voiture").value;
    var dateDebut = document.getElementById("dateDebut").value;
    var dateFin = document.getElementById("dateFin").value;

    afficherMessage("", "");

    // Validation : un contrôle à la fois, on s'arrête à la première erreur
    if (nom === "") {
        afficherMessage("Veuillez saisir votre nom et prénom.", "erreur");
        return;
    }
    if (nom.length < 3) {
        afficherMessage("Le nom doit contenir au moins 3 caractères.", "erreur");
        return;
    }
    if (email === "") {
        afficherMessage("Veuillez saisir votre email.", "erreur");
        return;
    }
    if (!emailValide(email)) {
        afficherMessage("L'adresse email n'est pas valide (exemple : nom@domaine.tn).", "erreur");
        return;
    }
    if (telephone === "") {
        afficherMessage("Veuillez saisir votre téléphone.", "erreur");
        return;
    }
    if (!telephoneValide(telephone)) {
        afficherMessage("Le numéro de téléphone n'est pas valide.", "erreur");
        return;
    }
    if (categorie === "") {
        afficherMessage("Veuillez sélectionner une catégorie.", "erreur");
        return;
    }
    if (voiture === "") {
        afficherMessage("Veuillez sélectionner une voiture.", "erreur");
        return;
    }
    if (dateDebut === "" || dateFin === "") {
        afficherMessage("Veuillez sélectionner les dates.", "erreur");
        return;
    }
    if (new Date(dateFin) < new Date(dateDebut)) {
        afficherMessage("La date de fin doit être supérieure ou égale à la date de début.", "erreur");
        return;
    }

    // Tout est valide : on calcule le prix puis on confirme
    if (calculerPrix()) {
        afficherMessage("Réservation validée avec succès. Total : " +
            document.getElementById("prixTotal").value, "succes");
    }
});
