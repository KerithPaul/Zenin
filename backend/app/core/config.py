from pydantic_settings import BaseSettings, SettingsConfigDict
from functools import lru_cache

from pathlib import Path

class Settings(BaseSettings):

    # App settings

    APP_NAME: str
    ENVIRONMENT: str
    DEBUG: bool = False
    PORT: int

    # Database settings

    DB_HOST: str
    DB_PORT: int
    DB_USER: str
    DB_PASS: str
    DB_NAME: str

    # Security settings

    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRY: int

    # Pydantic Config
    
    model_config =  SettingsConfigDict(
        env_file = Path(__file__).resolve().parent.parent.parent / ".env",
        env_file_encoding="utf-8",
        case_sensitive=True
    )

    # Computed property

    @property
    def database_url(self) -> str:
        return (
            f"mysql+pymysql://{self.DB_USER}:{self.DB_PASS}"
            f"@{self.DB_HOST}:{self.DB_PORT}/{self.DB_NAME}"
        )

# Singleton pattern

@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()