# SmartDoc AI

Ask questions about your documents. Upload PDFs, Word files, or text files and get accurate answers with source citations and confidence scores.

## How It Works

1. Upload a document → it gets parsed, chunked, and embedded into a local vector database
2. Ask a question → the system finds the most relevant chunks using semantic search
3. Claude reads those chunks and generates an accurate, grounded answer
4. Every answer comes with citations: document name, page number, and a confidence score

## Stack

- **Backend:** Python, FastAPI, ChromaDB, sentence-transformers, Claude API
- **Frontend:** React, Vite, Tailwind CSS

## Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

pip install -r requirements.txt

cp .env.example .env
# Open .env and add your ANTHROPIC_API_KEY

uvicorn main:app --reload
# API runs at http://localhost:8000
# Swagger docs at http://localhost:8000/docs
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:5173
```

## Project Structure

```
backend/
├── ingestion/      ← Module 1: Parse PDFs/DOCX/TXT into text chunks
├── embeddings/     ← Module 2: Convert chunks to vectors, store in ChromaDB
├── rag/            ← Module 3: Retrieve relevant chunks, call Claude API
├── routes/         ← Module 4: FastAPI HTTP endpoints
└── main.py         ← App entry point

frontend/src/
├── components/     ← UploadPanel, ChatWindow, MessageBubble, SourceCard
├── services/       ← Axios API calls
└── App.jsx         ← Root component

docs/
├── ARCHITECTURE.md         ← Full technical overview + interview prep
├── module_1_ingestion.md
├── module_2_embeddings.md
├── module_3_rag.md
├── module_4_api.md
└── module_5_frontend.md
```

## Confidence Scores

Each source citation shows a confidence percentage — how closely the retrieved chunk matched your question using cosine similarity. Green = high confidence, Yellow = medium, Red = low.
