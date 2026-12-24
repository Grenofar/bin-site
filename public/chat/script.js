const champ = document.querySelector("#prenom");
const resultat = document.querySelector("#resultat");

document.querySelector("#bouton").addEventListener("click", async () => {
    const reponse = await fetch(`/api/bonjour?prenom=${encodeURIComponent(champ.value)}`);
    const donnees = await reponse.json();
    resultat.textContent = donnees.message || donnees.error;
    });

const deuxiemechamp = document.querySelector("#age");
const deuxiemeresultat = document.querySelector("#resultats");

document.querySelector("#boutonenvoie").addEventListener("click", async () => {
    const reponseage = await fetch(`/api/seconde?age=${encodeURIComponent(deuxiemechamp.value)}`);
    const donneesage = await reponseage.json();
    deuxiemeresultat.textContent = donneesage.message || donneesage.error;
});
const code = crypto.randomUUID().slice(0, 6);

window.location.href = `./discuss/index.html?room=${code}`;