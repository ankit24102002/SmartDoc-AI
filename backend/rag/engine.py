import os
import google.generativeai as genai
from embeddings.vectorstore import query_collection

genai.configure(api_key=os.environ["GEMINI_API_KEY"])
_model = genai.GenerativeModel("gemini-2.0-flash")

_SYSTEM_PROMPT = (
    "You are a document assistant. Answer questions based strictly on the "
    "provided document excerpts. If the answer is not in the provided context, "
    "say \"I couldn't find this information in the uploaded documents.\" "
    "Be concise and accurate."
)


def _build_context(chunks: list[dict]) -> str:
    parts = []
    for i, chunk in enumerate(chunks, 1):
        meta = chunk["metadata"]
        parts.append(
            f"[Excerpt {i} | {meta['doc_name']} | Page {meta['page']}]\n{chunk['text']}"
        )
    return "\n\n---\n\n".join(parts)


def answer_question(question: str, collection_name: str = "documents") -> dict:
    chunks = query_collection(question, top_k=5, collection_name=collection_name)

    if not chunks:
        return {
            "answer": "No documents found. Please upload at least one document before asking questions.",
            "sources": [],
        }

    context = _build_context(chunks)
    prompt = f"{_SYSTEM_PROMPT}\n\nDocument excerpts:\n\n{context}\n\nQuestion: {question}"

    try:
        response = _model.generate_content(prompt)
        answer_text = response.text
    except Exception as e:
        answer_text = f"Gemini API error: {str(e)}"

    sources = []
    for chunk in chunks:
        excerpt = chunk["text"]
        sources.append({
            "doc_name": chunk["metadata"]["doc_name"],
            "page": chunk["metadata"]["page"],
            "confidence": chunk["confidence"],
            "excerpt": excerpt[:200] + "..." if len(excerpt) > 200 else excerpt,
        })

    return {
        "answer": answer_text,
        "sources": sources,
    }
