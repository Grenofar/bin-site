from fastapi import FastAPI
app = FastAPI()

@app.get("/api/bonjour")
def bonjour(prenom: str = "inconnu"):
    if not prenom.isalpha():
       return{"error": "Entre uniquement des lettres"}
    return {"message": f"Bonjour {prenom} !"}
    

@app.get("/api/seconde")
def bonjour(age: str = "inconnu"):
    if not age.isdigit():
        return{"error": "Entre uniquement des chiffres"}
    return {"message": f"Tu as {age}"}