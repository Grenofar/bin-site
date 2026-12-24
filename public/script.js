const champ = document.querySelector("#prenom");
const resultat = document.querySelector("#resultat");

document.querySelector("#bouton").addEventListener("click", async () => {
    const reponse = await fetch(`/api/bonjour?prenom=${encodeURIComponent(champ.value)}`);
    const donnees = await reponse.json();
    resultat.textContent = donnees.message;
    });

const deuxiemechamp = document.querySelector("#age");
const deuxiemeresultat = document.querySelector("#resultat");

document.querySelector("#boutonenvoie").addEvenetListener("click", async () => {
    const reponseage = await fetch('/api/seconde?age=${encodeURICompenent(champ.value)}'); 
    const doneesage = await reponse.json();
    resultats.textContent = doneesage.message;
    });