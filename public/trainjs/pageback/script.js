appel.onclick = async () => {
    const r = await fetch('/api/salut?nom');
    res.textContent = (await r.json()).message;
}