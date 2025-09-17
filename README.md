# Landscape Vision Estimator MVP

A barebones MVP that lets users upload a yard photo, place landscaping elements (trees, shrubs, sod, mulch), and get a **rough cost estimate**.  

This project is split into two parts:  
- **Frontend** → React (Vite + TypeScript)  
- **Backend** → FastAPI (Python)  

---

## Quick Start

### 1. Clone the repo
```bash
git clone https://github.com/brdsmth/landscape-vision-estimator.git
cd landscape-vision-estimator
```

### 2. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install fastapi uvicorn pydantic
```

#### Run 

`uvicorn main:app --reload --port 8000` 

### 3. Frontend Setup 
```bash 
cd ../frontend
npm install
``` 

#### Run 

`npm run dev`

## Project Structure 

```
landscape-vision-estimator/
├── backend/              # FastAPI server
│   ├── main.py           # API with /estimate endpoint
│   ├── costs.json        # Simple cost table
│
├── frontend/             # React app
│   ├── src/
│   │   ├── App.tsx       # UI
│   │   └── api.ts        # Calls backend API
│
├── .gitignore
└── README.md