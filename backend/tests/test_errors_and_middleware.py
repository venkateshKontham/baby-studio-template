from fastapi import FastAPI
from httpx import ASGITransport, AsyncClient
from pydantic import BaseModel

from app.core.errors import ConflictError


class Payload(BaseModel):
    name: str


def _add_probe_routes(app: FastAPI) -> None:
    @app.post("/_probe/validate")
    async def validate(payload: Payload) -> Payload:
        return payload

    @app.get("/_probe/conflict")
    async def conflict() -> None:
        raise ConflictError("Slot already booked", details={"slot": "10:00"})

    @app.get("/_probe/crash")
    async def crash() -> None:
        raise RuntimeError("secret internal detail")


async def test_unknown_route_uses_error_envelope(client: AsyncClient) -> None:
    response = await client.get("/does-not-exist")
    assert response.status_code == 404
    error = response.json()["error"]
    assert error["code"] == "not_found"
    assert error["request_id"] == response.headers["x-request-id"]


async def test_validation_and_domain_errors(app: FastAPI, client: AsyncClient) -> None:
    _add_probe_routes(app)

    invalid = await client.post("/_probe/validate", json={})
    assert invalid.status_code == 422
    assert invalid.json()["error"]["code"] == "validation_error"
    assert invalid.json()["error"]["details"][0]["loc"] == ["body", "name"]

    conflict = await client.get("/_probe/conflict")
    assert conflict.status_code == 409
    assert conflict.json()["error"] == {
        "code": "conflict",
        "message": "Slot already booked",
        "details": {"slot": "10:00"},
        "request_id": conflict.headers["x-request-id"],
    }


async def test_unhandled_errors_do_not_leak_internals(app: FastAPI) -> None:
    _add_probe_routes(app)
    transport = ASGITransport(app=app, raise_app_exceptions=False)
    async with AsyncClient(transport=transport, base_url="http://testserver") as ac:
        response = await ac.get("/_probe/crash")
    assert response.status_code == 500
    assert response.json()["error"]["code"] == "internal_error"
    assert "secret internal detail" not in response.text


async def test_request_id_is_generated_echoed_and_sanitized(client: AsyncClient) -> None:
    generated = await client.get("/health/live")
    assert len(generated.headers["x-request-id"]) == 32

    echoed = await client.get("/health/live", headers={"X-Request-ID": "abc-123"})
    assert echoed.headers["x-request-id"] == "abc-123"

    unsafe = await client.get("/health/live", headers={"X-Request-ID": "bad id\nwith newline"})
    assert unsafe.headers["x-request-id"] != "bad id\nwith newline"


async def test_cors_allows_only_configured_origins(client: AsyncClient) -> None:
    allowed = await client.options(
        "/health/live",
        headers={"Origin": "http://localhost:3000", "Access-Control-Request-Method": "GET"},
    )
    assert allowed.headers.get("access-control-allow-origin") == "http://localhost:3000"

    denied = await client.options(
        "/health/live",
        headers={"Origin": "https://evil.example", "Access-Control-Request-Method": "GET"},
    )
    assert "access-control-allow-origin" not in denied.headers
