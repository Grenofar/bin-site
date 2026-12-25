appel.onclick = async () => {
    const r = await fetch('/api/trainjs?nom');
    res.textContent = (await r.json()).message;
}

verif.onclick = async () => {
    const r =await fetch('api/trainvde?text')
    entree.textContent = (await r.json()).message;
}