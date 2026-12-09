"""Application settings loaded from environment variables (12-factor).

Secrets are never hardcoded: they come from the environment or a secret manager
(e.g. Google Secret Manager mounted as env vars on Cloud Run).
"""

from functools import lru_cache
from typing import Annotated, Literal

from pydantic import Field, PostgresDsn, SecretStr, field_validator, model_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

Environment = Literal["development", "test", "staging", "production"]

# Local-development placeholder only; rejected by validation when ENVIRONMENT=production.
_INSECURE_DEV_SECRET = "dev-insecure-secret-key-change-me-0000000000"  # noqa: S105


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "Baby Studio API"
    environment: Environment = "development"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"
    log_json: bool = True

    database_url: PostgresDsn = Field(
        default=PostgresDsn("postgresql+psycopg://babystudio:babystudio@localhost:5432/babystudio"),
        description="SQLAlchemy URL using the psycopg (v3) driver.",
    )
    database_pool_size: int = Field(default=5, ge=1, le=50)
    database_max_overflow: int = Field(default=5, ge=0, le=50)

    secret_key: SecretStr = SecretStr(_INSECURE_DEV_SECRET)
    cors_origins: Annotated[list[str], NoDecode] = ["http://localhost:3000"]
    docs_enabled: bool = True

    @field_validator("cors_origins", mode="before")
    @classmethod
    def _split_origins(cls, value: object) -> object:
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value

    @field_validator("database_url")
    @classmethod
    def _require_psycopg_driver(cls, value: PostgresDsn) -> PostgresDsn:
        if value.scheme != "postgresql+psycopg":
            raise ValueError("DATABASE_URL must use the 'postgresql+psycopg://' scheme")
        return value

    @model_validator(mode="after")
    def _check_production_safety(self) -> "Settings":
        if self.environment == "production":
            key = self.secret_key.get_secret_value()
            if key == _INSECURE_DEV_SECRET or len(key) < 32:
                raise ValueError("SECRET_KEY must be set to a random value of at least 32 characters")
            if "*" in self.cors_origins:
                raise ValueError("Wildcard CORS origins are not allowed in production")
        return self

    @property
    def is_production(self) -> bool:
        return self.environment == "production"


@lru_cache
def get_settings() -> Settings:
    return Settings()
