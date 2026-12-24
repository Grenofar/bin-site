
document.addEventListener("DOMContentLoaded", () => {
    console.log("CHAT JS CHARGÉ");

    const creer = document.getElementById("creer");
    const rejoindre = document.getElementById("rej");
    const champCode = document.getElementById("coderej");

    if (!creer || !rejoindre || !champCode) {
        console.error("Éléments HTML introuvables");
        return;
    }

    creer.addEventListener("click", () => {
        console.log("Clic sur créer détecté");

        const code = crypto.randomUUID().slice(0, 8);

        window.location.href =
            "/chat/discuss/index.html?room=" + code;
    });

    rejoindre.addEventListener("click", () => {
        const code = champCode.value.trim();

        if (!/^[a-zA-Z0-9_-]{1,50}$/.test(code)) {
            alert("Code invalide !");
            return;
        }

        window.location.href =
            "/chat/discuss/index.html?room=" +
            encodeURIComponent(code);
    });
});
