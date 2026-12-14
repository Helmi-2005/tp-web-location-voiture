/* ==========================================================
   AUTO RENT — Amélioration IA n°3 : apparition progressive
   Les éléments portant la classe .reveal apparaissent (fondu + léger
   glissement) lorsqu'ils entrent dans la fenêtre. Les styles sont
   dans css/custom.css ; prefers-reduced-motion est respecté.
   ========================================================== */
document.addEventListener("DOMContentLoaded", function () {
    var elements = document.querySelectorAll(".reveal");
    var sansAnimation = !("IntersectionObserver" in window) ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    if (sansAnimation) {
        elements.forEach(function (el) { el.classList.add("visible"); });
        return;
    }
    var observateur = new IntersectionObserver(function (entrees, obs) {
        entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                obs.unobserve(entree.target);   // l'animation ne joue qu'une fois
            }
        });
    }, { threshold: 0.1 });
    elements.forEach(function (el) { observateur.observe(el); });
});
