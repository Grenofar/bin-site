from fastapi import fastapi
app = FastAPU()

@app.get("/api/bonjour")
def bonjour(prenom: str = "inconnu"):
    return {"message": f"Bonjour"}