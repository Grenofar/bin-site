
const message = document.querySelector("#message");
const envoie = document.querySelector("#envoyer");
const chatdiv = document.querySelector("#chatspace");

// Récupérer le code du salon dans l'URL
const params = new URLSearchParams(window.location.search);
const room = params.get("room");

// Afficher le code du salon
document.querySelector("#room-code").textContent = room || "Aucun salon";

// Connexion au serveur
const socket = new WebSocket(
    `wss://grnfr-bin.vercel.app/ws/${room}`
);

// Quand la connexion est ouverte
socket.onopen = () => {
    console.log("Connecté au salon :", room);
};

// Recevoir les messages
socket.onmessage = (event) => {
    const p = document.createElement("p");
    p.textContent = event.data;
    p.style.margin = "10px";
    chatdiv.appendChild(p);
};

// Gérer les erreurs
socket.onerror = () => {
    console.log("Erreur de connexion WebSocket");
};

// Gérer la déconnexion
socket.onclose = () => {
    console.log("Connexion fermée");
};

// Envoyer un message
envoie.addEventListener("click", () => {
    const texte = message.value.trim();

    if (texte !== "" && socket.readyState === WebSocket.OPEN) {
        socket.send(texte);
        message.value = "";
    }
});
