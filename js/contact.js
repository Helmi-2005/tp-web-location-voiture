/* ==========================================================
   AUTO RENT — Partie 4 : validation du formulaire de contact
   Une règle par champ : elle retourne un message d'erreur ou "".
   Les classes Bootstrap is-valid / is-invalid affichent le résultat.
   ========================================================== */
document.addEventListener("DOMContentLoaded", function () {
    const formulaire = document.getElementById("formContact");
    const retour = document.getElementById("retourContact");
    const compteur = document.getElementById("compteur");

    const regles = {
        nom: function (v) {
            return v.trim().length < 3 ? "Le nom est obligatoire (3 caractères minimum)." : "";
        },
        email: function (v) {
            if (v.trim() === "") return "L'email est obligatoire.";
            return Outils.REGEX_EMAIL.test(v.trim()) ? "" : "L'adresse email n'est pas valide (exemple : nom@domaine.tn).";
        },
        telephone: function (v) {
            if (v.trim() === "") return "Le téléphone est obligatoire.";
            return Outils.REGEX_TEL.test(v.trim()) ? "" : "Le numéro de téléphone n'est pas valide.";
        },
        sujet: function (v) {
            return v.trim().length < 5 ? "Le sujet est obligatoire (5 caractères minimum)." : "";
        },
        message: function (v) {
            if (v.trim().length < 10) return "Le message doit contenir au moins 10 caractères.";
            return v.length > 500 ? "Le message ne doit pas dépasser 500 caractères." : "";
        }
    };

    // Valide un champ, affiche le résultat et retourne true s'il est valide
    function validerChamp(id) {
        const champ = document.getElementById(id);
        const erreur = regles[id](champ.value);
        champ.classList.toggle("is-invalid", erreur !== "");
        champ.classList.toggle("is-valid", erreur === "");
        champ.parentElement.querySelector(".invalid-feedback").textContent = erreur;
        return erreur === "";
    }

    // Contrôle dès que l'utilisateur quitte un champ
    Object.keys(regles).forEach(function (id) {
        document.getElementById(id).addEventListener("blur", function () { validerChamp(id); });
    });

    // Compteur de caractères du message
    document.getElementById("message").addEventListener("input", function () {
        compteur.textContent = this.value.length;
    });

    formulaire.addEventListener("submit", function (event) {
        event.preventDefault();

        // map() contrôle tous les champs (sans s'arrêter au premier) pour afficher toutes les erreurs
        const resultats = Object.keys(regles).map(validerChamp);

        if (resultats.every(Boolean)) {
            const nom = document.getElementById("nom").value.trim();
            retour.className = "alert alert-success mt-3";
            retour.textContent = "Merci " + nom + " ! Votre message a bien été enregistré (simulation : aucun envoi réel).";
            formulaire.reset();
            compteur.textContent = "0";
            formulaire.querySelectorAll(".is-valid, .is-invalid").forEach(function (el) {
                el.classList.remove("is-valid", "is-invalid");
            });
        } else {
            retour.className = "alert alert-danger mt-3";
            retour.textContent = "Veuillez corriger les champs signalés en rouge.";
            const premier = formulaire.querySelector(".is-invalid");
            if (premier) premier.focus();
        }
    });
});
