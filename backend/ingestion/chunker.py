from langchain_text_splitters import RecursiveCharacterTextSplitter

_splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
    length_function=len,
)


def chunk_pages(pages: list[dict], doc_name: str) -> list[dict]:
    chunks = []
    for page in pages:
        texts = _splitter.split_text(page["text"])
        for idx, text in enumerate(texts):
            chunks.append({
                "text": text,
                "metadata": {
                    "doc_name": doc_name,
                    "page": page["page"],
                    "chunk_index": idx,
                }
            })
    return chunks
