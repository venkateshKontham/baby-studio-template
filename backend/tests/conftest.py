import os
from collections.abc import AsyncIterator

import psycopg
import pytest
from fastapi import FastAPI
from httpx import ASGITransport, AsyncClient

from app.core.config import Settings, get_settings
from app.main import create_app

TEST_DATABASE_URL = os.environ.get(
    "DATABASE_URL", "postgresql+psycopg://babystudio:babystudio@localhost:5432/babystudio"
)


def _database_reachable(url: str) -> bool:
    try:
        with psycopg.connect(url.replace("+psycopg", ""), connect_timeout=3):
            return True
    except psycopg.OperationalError:
        return False


@pytest.fixture(scope="session")
def settings() -> Settings:
    return Settings(environment="test", database_url=TEST_DATABASE_URL, log_json=False, log_level="WARNING")


@pytest.fixture(scope="session")
def database_available() -> None:
    """Skip DB tests when PostgreSQL is unreachable, unless REQUIRE_DB=1 (CI) makes it a failure."""
    if _database_reachable(TEST_DATABASE_URL):
        return
    message = f"PostgreSQL not reachable at {TEST_DATABASE_URL.split('@')[-1]}"
    if os.environ.get("REQUIRE_DB") == "1":
        pytest.fail(message)
    pytest.skip(message)


@pytest.fixture
def app(settings: Settings) -> FastAPI:
    get_settings.cache_clear()
    application = create_app(settings)
    application.dependency_overrides[get_settings] = lambda: settings
    return application


@pytest.fixture
async def client(app: FastAPI) -> AsyncIterator[AsyncClient]:
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://testserver") as ac:
        yield ac
