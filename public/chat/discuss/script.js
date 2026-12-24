const message = document.querySelector("#message");
const envoie = document.querySelector("#envoyer");
const chatdiv = document.querySelector("#chatspace");
const params = new URLSearchParams(window.location.search);
const room = params.get("room");

console.log(room);
document.querySelector("#room-code").textContent = code;


document.querySelector("#envoyer").addEventListener("click", async () => {
    if (message.value.trim() !== "") {    
        let p = document.createElement("p");
        p.textContent = message.value ;
        p.style.margin = "10px";
        chatdiv.appendChild(p)        
        }
    message.value = "";
    });

    

