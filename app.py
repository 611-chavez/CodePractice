from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import json
import random

app = FastAPI(title="Random Quote Generator")

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# Cargar frases
with open("quotes.json", "r", encoding="utf-8") as f:
    quotes = json.load(f)

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    quote = random.choice(quotes)
    return templates.TemplateResponse("index.html", {"request": request, "quote": quote})

@app.get("/api/exercise")
async def api_quote():
    return random.choice(quotes)