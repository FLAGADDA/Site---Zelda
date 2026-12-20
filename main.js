const bouton = document.getElementById('bouton-mode');

/* Applique le mode choisi (true = sombre) : classe sur le body + texte du bouton*/
function appliquerMode(sombre) {
    document.body.classList.toggle("dark-mode", sombre);

    if (sombre) {
        bouton.innerHTML = "Light Mode";
    } else {
        bouton.innerHTML = "Dark Mode";
    }
}


/*fait avec un tuto puis l'ia car je ne cromprenais pas comment faire pour que le bouton sauvegarde le mode le choix de mode dans les autres pages*/
/*Au chargement : on retrouve le mode choisi sur la page précédente*/
let modeSauvegarde = null;
try {
    modeSauvegarde = localStorage.getItem("mode");
} catch (e) {}
appliquerMode(modeSauvegarde === "dark");

/* Au clic : on bascule et on mémorise le choix */
bouton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const sombre = document.body.classList.contains("dark-mode");

    if (sombre) {
        bouton.innerHTML = "Light Mode";
    } else {
        bouton.innerHTML = "Dark Mode";
    }

    try {
        localStorage.setItem("mode", sombre ? "dark" : "light");
    } catch (e) {}
});


/* Fait avec un tuto */
/* Tabs */
const onglets = document.querySelectorAll('.onglet');
const panneaux = document.querySelectorAll('.panneau');

onglets.forEach(function(onglet) {
    onglet.addEventListener("click", function() {
        onglets.forEach(function(o) {
            o.classList.remove("actif");
            o.setAttribute("aria-selected", "false");
        });
        panneaux.forEach(function(p) { p.classList.remove("actif"); });

        onglet.classList.add("actif");
        onglet.setAttribute("aria-selected", "true");
        document.getElementById(onglet.dataset.cible).classList.add("actif");
    });
});
