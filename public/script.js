const champ = document.querySelector("#prenom");
const resultat = document.querySelector("#resultat");

document.querySelector("#bouton").addEventListener("click", async () => {
    const reponse = await fetch(`/api/bonjour?prenom=${encodeURIComponent(champ.value)}`);
    const donnees = await reponse.json();
    resultat.textContent = donnees.message;
    });