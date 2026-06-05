import uuid
import chromadb
from sentence_transformers import SentenceTransformer

_model = SentenceTransformer("all-MiniLM-L6-v2")
_client = chromadb.PersistentClient(path="./chroma_db")


def _get_collection(name: str = "documents"):
    return _client.get_or_create_collection(
        name=name,
        metadata={"hnsw:space": "cosine"},
    )


def store_chunks(chunks: list[dict], collection_name: str = "documents") -> int:
    if not chunks:
        return 0

    collection = _get_collection(collection_name)
    texts = [c["text"] for c in chunks]
    embeddings = _model.encode(texts, show_progress_bar=False).tolist()

    collection.add(
        ids=[str(uuid.uuid4()) for _ in chunks],
        embeddings=embeddings,
        documents=texts,
        metadatas=[c["metadata"] for c in chunks],
    )
    return len(chunks)


def query_collection(question: str, top_k: int = 5, collection_name: str = "documents") -> list[dict]:
    collection = _get_collection(collection_name)
    query_embedding = _model.encode([question], show_progress_bar=False).tolist()

    results = collection.query(
        query_embeddings=query_embedding,
        n_results=min(top_k, collection.count()),
        include=["documents", "metadatas", "distances"],
    )

    chunks = []
    for doc, meta, dist in zip(
        results["documents"][0],
        results["metadatas"][0],
        results["distances"][0],
    ):
        confidence = round((1 - dist) * 100, 1)
        chunks.append({
            "text": doc,
            "metadata": meta,
            "confidence": confidence,
        })

    return chunks


def delete_document(doc_name: str, collection_name: str = "documents") -> int:
    collection = _get_collection(collection_name)
    results = collection.get(where={"doc_name": doc_name})
    if results["ids"]:
        collection.delete(ids=results["ids"])
    return len(results["ids"])


def list_documents(collection_name: str = "documents") -> list[str]:
    collection = _get_collection(collection_name)
    if collection.count() == 0:
        return []
    results = collection.get(include=["metadatas"])
    seen = set()
    docs = []
    for meta in results["metadatas"]:
        name = meta["doc_name"]
        if name not in seen:
            seen.add(name)
            docs.append(name)
    return docs
