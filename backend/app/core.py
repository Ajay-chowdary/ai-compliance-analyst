from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    openai_api_key: str | None = None
    database_url: str = "sqlite:///./compliance_ai.db"
    model_name: str = "gpt-4.1-mini"
    embedding_model: str = "text-embedding-3-small"
    review_confidence_threshold: float = 0.75
    upload_dir: str = "storage/uploads"


@lru_cache
def get_settings() -> Settings:
    return Settings()
