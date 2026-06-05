from fastapi import APIRouter
from pydantic import BaseModel

from rag.engine import answer_question

router = APIRouter(prefix="/api/query", tags=["query"])


class QueryRequest(BaseModel):
    question: str
    collection: str = "documents"


@router.post("/")
async def query_documents(request: QueryRequest):
    if not request.question.strip():
        return {"answer": "Please enter a question.", "sources": []}
    return answer_question(request.question, collection_name=request.collection)
