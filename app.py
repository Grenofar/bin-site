from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import asyncio
import re

app = FastAPI()

rooms = {}
rooms_lock = asyncio.Lock()


@app.get("/api/bonjour")
async def bonjour(prenom: str = "inconnu"):
    if not prenom.isalpha():
        return {"error": "Entre uniquement des lettres"}

    return {"message": f"Bonjour {prenom} !"}


@app.get("/api/seconde")
async def seconde(age: str = "inconnu"):
    if not age.isdigit():
        return {"error": "Entre uniquement des chiffres"}

    return {"message": f"Tu as {age} ans"}


@app.websocket("/ws/{room}")
async def chat(websocket: WebSocket, room: str):

    if not re.fullmatch(r"[a-zA-Z0-9_-]{1,50}", room):
        await websocket.close(code=1008)
        return

    await websocket.accept()

    async with rooms_lock:
        if room not in rooms:
            rooms[room] = []

        if len(rooms[room]) >= 2:
            await websocket.close(code=1008)
            return

        rooms[room].append(websocket)

    try:
        while True:
            message = await websocket.receive_text()

            if not message.strip():
                continue

            async with rooms_lock:
                users = list(rooms.get(room, []))

            for user in users:
                try:
                    await user.send_text(message)
                except Exception:
                    pass

    except WebSocketDisconnect:
        pass

    finally:
        async with rooms_lock:
            if room in rooms and websocket in rooms[room]:
                rooms[room].remove(websocket)

            if room in rooms and not rooms[room]:
                del rooms[room]


# Toujours à la fin : sinon "/" passe avant les routes /api et /ws
app.mount("/", StaticFiles(directory=Path(__file__).parent / "public", html=True), name="public")