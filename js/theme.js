/* ==========================================================
   AUTO RENT — Amélioration IA n°1 : mode sombre persistant
   Bootstrap 5.3 gère le thème via l'attribut data-bs-theme.
   Le choix est mémorisé dans localStorage ; à défaut, on suit
   la préférence du système (prefers-color-scheme).
   Ce script est chargé dans le <head> pour éviter un flash blanc.
   ========================================================== */
(function () {
    var CLE = "autorent-theme";

    function lire() { try { return localStorage.getItem(CLE); } catch (e) { return null; } }
    function ecrire(theme) { try { localStorage.setItem(CLE, theme); } catch (e) { } }

    function appliquer(theme) {
        document.documentElement.setAttribute("data-bs-theme", theme);
        var bouton = document.getElementById("btnTheme");
        if (bouton) bouton.textContent = theme === "dark" ? "☀️ Mode clair" : "🌙 Mode sombre";
    }

    var theme = lire() || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    appliquer(theme);

    document.addEventListener("DOMContentLoaded", function () {
        appliquer(theme);   // met à jour le libellé du bouton, maintenant présent dans la page
        var bouton = document.getElementById("btnTheme");
        if (bouton) {
            bouton.addEventListener("click", function () {
                theme = theme === "dark" ? "light" : "dark";
                ecrire(theme);
                appliquer(theme);
            });
        }
    });
})();
