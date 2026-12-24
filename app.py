from fastapi import FastAPI
app = FastAPI()

@app.get("/api/bonjour")
def bonjour(prenom: str = "inconnu"):
    return {"message": f"Bonjour {prenom} !"}

@app.get("/api/seconde")
def bonjour(age : str = "inconnu"):
    return {"message": f"Tu as {age}"}