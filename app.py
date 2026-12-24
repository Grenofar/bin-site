
from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI()

rooms = {}


@app.get("/api/bonjour")
def bonjour(prenom: str = "inconnu"):
    if not prenom.isalpha():
        return {"error": "Entre uniquement des lettres"}
    return {"message": f"Bonjour {prenom} !"}


@app.get("/api/seconde")
def seconde(age: str = "inconnu"):
    if not age.isdigit():
        return {"error": "Entre uniquement des chiffres"}
    return {"message": f"Tu as {age}"}


@app.websocket("/ws/{room}")
async def chat(websocket: WebSocket, room: str):
    if room not in rooms:
        rooms[room] = []

    if len(rooms[room]) >= 2:
        await websocket.close(code=1008)
        return

    await websocket.accept()
    rooms[room].append(websocket)

    try:
        while True:
            message = await websocket.receive_text()

            for user in rooms[room]:
                await user.send_text(message)

    except WebSocketDisconnect:
        rooms[room].remove(websocket)

        if len(rooms[room]) == 0:
            del rooms[room]
