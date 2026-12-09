"""Verifies the Alembic migration chain applies and reverts cleanly on PostgreSQL."""

import subprocess
import sys
from pathlib import Path

import pytest

from tests.conftest import TEST_DATABASE_URL

BACKEND_DIR = Path(__file__).resolve().parents[1]


def _alembic(*args: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(  # noqa: S603 - fixed argv, no shell
        [sys.executable, "-m", "alembic", *args],
        cwd=BACKEND_DIR,
        env={"DATABASE_URL": TEST_DATABASE_URL, "PATH": ""},
        capture_output=True,
        text=True,
        check=False,
    )


@pytest.mark.db
@pytest.mark.usefixtures("database_available")
def test_migrations_upgrade_and_downgrade() -> None:
    for args in (("upgrade", "head"), ("downgrade", "base"), ("upgrade", "head")):
        result = _alembic(*args)
        assert result.returncode == 0, result.stderr

    current = _alembic("current")
    assert "0001 (head)" in current.stdout
