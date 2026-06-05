from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    anthropic_api_key: str
    chroma_persist_path: str = "./chroma_db"
    uploads_path: str = "./uploads"
    chunk_size: int = 500
    chunk_overlap: int = 50
    top_k_results: int = 5
    embedding_model: str = "all-MiniLM-L6-v2"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
