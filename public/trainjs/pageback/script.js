appel.onclick = async () => {
    const r = await fetch('/api/trainjs?nom');
    res.textContent = (await r.json()).message;
}

