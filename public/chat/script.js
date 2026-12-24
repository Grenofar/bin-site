
const creer = document.querySelector("#creer");
const rejoindre = document.querySelector("#rej");
const champCode = document.querySelector("#coderej");

// Créer une nouvelle discussion
creer.addEventListener("click", () => {
    const code = crypto.randomUUID().slice(0, 8);

    window.location.href =
        `./discuss/index.html?room=${encodeURIComponent(code)}`;
});

// Rejoindre une discussion existante
rejoindre.addEventListener("click", () => {
    const code = champCode.value.trim();

    if (!code) {
        alert("Entre un code de session !");
        return;
    }

    if (!/^[a-zA-Z0-9_-]{1,50}$/.test(code)) {
        alert("Code de session invalide !");
        return;
    }

    window.location.href =
        `./discuss/index.html?room=${encodeURIComponent(code)}`;
});

// Rejoindre avec la touche Entrée
champCode.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        rejoindre.click();
    }
});
