from fastapi import FastAPI
app = FastAPI()

@app.get("/api/bonjour")
def bonjour(prenom: str = "inconnu"):
    return {"message": f"Bonjour {prenom} !"}
    