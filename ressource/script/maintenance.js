/* ==========================================================================
   maintenance.js
   Script propre à la page de maintenance — à placer dans
   /ressource/script/maintenance.js

   Le script.js du site n'est pas chargé sur cette page : il plante sur
   #contact (absent ici) et anime les sections en les masquant au chargement.
   On reprend uniquement la bascule de thème, avec la même classe (.dark-mode
   sur <body>) et la même clé localStorage ("darkMode") que script.js, afin
   que la préférence de l'utilisateur soit partagée avec le reste du site.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
    var darkModeToggle = document.getElementById('dark-mode-toggle');
    var body = document.body;

    if (!darkModeToggle) {
        return;
    }

    // Préférence enregistrée (même clé que script.js)
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }

    syncToggle();

    darkModeToggle.addEventListener('click', function () {
        body.classList.toggle('dark-mode');

        var isDark = body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');

        syncToggle();
    });

    function syncToggle() {
        var isDark = body.classList.contains('dark-mode');
        darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        darkModeToggle.setAttribute(
            'aria-label',
            isDark ? 'Activer le mode clair' : 'Activer le mode sombre'
        );
    }

    // Rechargement automatique toutes les 60 s (optionnel, décommenter si utile) :
    // setTimeout(function () { window.location.reload(); }, 60000);
});
