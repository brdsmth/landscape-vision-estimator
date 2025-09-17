from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json

app = FastAPI()

# Allow frontend (localhost:5173) to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

with open("costs.json") as f:
    COST_TABLE = json.load(f)

class EstimateRequest(BaseModel):
    items: dict  # e.g. {"tree": 3, "sod": 200}

@app.post("/estimate")
def estimate(req: EstimateRequest):
    total = 0
    breakdown = {}
    for item, qty in req.items.items():
        unit_cost = COST_TABLE.get(item, 0)
        item_total = unit_cost * qty
        breakdown[item] = item_total
        total += item_total
    return {"breakdown": breakdown, "total": total}
