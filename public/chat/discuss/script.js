
const message = document.querySelector("#message");
const envoie = document.querySelector("#envoyer");
const chatdiv = document.querySelector("#chatspace");
const roomCode = document.querySelector("#room-code");

const params = new URLSearchParams(window.location.search);
const room = params.get("room");

let socket = null;

// Vérification du salon
if (!room || !/^[a-zA-Z0-9_-]{1,50}$/.test(room)) {
    roomCode.textContent = "Code de salon invalide";
    envoie.disabled = true;
    message.disabled = true;
} else {
    roomCode.textContent = `Salon : ${room}`;

    const protocol = window.location.protocol === "https:"
        ? "wss:"
        : "ws:";

    const socketUrl =
        `${protocol}//${window.location.host}/ws/${encodeURIComponent(room)}`;

    socket = new WebSocket(socketUrl);

    socket.onopen = () => {
        roomCode.textContent = `Connecté au salon : ${room}`;
    };

    socket.onmessage = (event) => {
        const p = document.createElement("p");

        p.textContent = event.data;
        p.style.margin = "10px";

        chatdiv.appendChild(p);
        chatdiv.scrollTop = chatdiv.scrollHeight;
    };

    socket.onerror = () => {
        roomCode.textContent = "Erreur de connexion au serveur";
    };

    socket.onclose = (event) => {
        if (event.code === 1008) {
            roomCode.textContent = "Salon complet (2 personnes maximum)";
        } else {
            roomCode.textContent = "Connexion fermée";
        }

        envoie.disabled = true;
    };
}

// Envoyer un message
function envoyerMessage() {
    const texte = message.value.trim();

    if (!texte) return;

    if (!socket || socket.readyState !== WebSocket.OPEN) {
        alert("Tu n'es pas connecté au serveur !");
        return;
    }

    socket.send(texte);
    message.value = "";
    message.focus();
}

envoie.addEventListener("click", envoyerMessage);

message.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        envoyerMessage();
    }
});
