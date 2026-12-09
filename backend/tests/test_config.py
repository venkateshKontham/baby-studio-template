import pytest
from pydantic import ValidationError

from app.core.config import Settings
from app.main import create_app


def test_cors_origins_parsed_from_comma_separated_env(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("CORS_ORIGINS", "https://a.example, https://b.example")
    assert Settings().cors_origins == ["https://a.example", "https://b.example"]


def test_production_rejects_default_secret_key() -> None:
    with pytest.raises(ValidationError, match="SECRET_KEY"):
        Settings(environment="production")


def test_production_rejects_wildcard_cors() -> None:
    with pytest.raises(ValidationError, match="Wildcard CORS"):
        Settings(environment="production", secret_key="x" * 40, cors_origins=["*"])


def test_production_accepts_strong_secret() -> None:
    settings = Settings(environment="production", secret_key="x" * 40, cors_origins=["https://site.example"])
    assert settings.is_production
    assert "x" * 40 not in repr(settings)  # secrets are masked


def test_database_url_requires_psycopg_driver() -> None:
    with pytest.raises(ValidationError, match="postgresql\\+psycopg"):
        Settings(database_url="postgresql+asyncpg://u:p@localhost/db")


def test_docs_can_be_disabled() -> None:
    app = create_app(Settings(environment="test", docs_enabled=False, log_json=False))
    paths = {getattr(route, "path", None) for route in app.routes}
    assert "/docs" not in paths
    assert "/openapi.json" not in paths
