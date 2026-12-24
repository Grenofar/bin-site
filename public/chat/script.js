
document.addEventListener("DOMContentLoaded", () => {

    const creer = document.querySelector("#creer");
    const rejoindre = document.querySelector("#rej");
    const champCode = document.querySelector("#coderej");
    const erreur = document.querySelector("#erreur");

    function afficherErreur(texte) {
        erreur.textContent = texte;
    }

    // Créer une discussion
    creer.addEventListener("click", () => {

        afficherErreur("");

        let code;

        if (crypto.randomUUID) {
            code = crypto.randomUUID().slice(0, 8);
        } else {
            code = Math.random().toString(36).slice(2, 10);
        }

        window.location.assign(
            "/chat/discuss/index.html?room=" +
            encodeURIComponent(code)
        );
    });

    // Rejoindre une discussion
    function rejoindreSalon() {

        const code = champCode.value.trim();

        afficherErreur("");

        if (!code) {
            afficherErreur("Entre un code de session !");
            return;
        }

        if (!/^[a-zA-Z0-9_-]{1,50}$/.test(code)) {
            afficherErreur("Code de session invalide !");
            return;
        }

        window.location.assign(
            "/chat/discuss/index.html?room=" +
            encodeURIComponent(code)
        );
    }

    rejoindre.addEventListener("click", rejoindreSalon);

    champCode.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            rejoindreSalon();
        }
    });

});
