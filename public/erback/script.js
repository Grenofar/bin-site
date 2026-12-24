
async function appelerAPI(url, resultat) {
    resultat.textContent = "Chargement...";

    try {
        const response = await fetch(url);
        const data = await response.json();

        resultat.textContent =
            data.message || data.error || "Réponse inconnue";

    } catch (error) {
        console.error("Erreur API :", error);
        resultat.textContent = "Impossible de contacter le serveur.";
    }
}

const champ = document.querySelector("#prenom");
const resultat = document.querySelector("#resultat");

document.querySelector("#bouton").addEventListener("click", () => {
    appelerAPI(
        `/api/bonjour?prenom=${encodeURIComponent(champ.value.trim())}`,
        resultat
    );
});

const deuxiemechamp = document.querySelector("#age");
const deuxiemeresultat = document.querySelector("#resultats");

document.querySelector("#boutonenvoie").addEventListener("click", () => {
    appelerAPI(
        `/api/seconde?age=${encodeURIComponent(deuxiemechamp.value.trim())}`,
        deuxiemeresultat
    );
});
