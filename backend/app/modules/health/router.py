"""Health probes.

- /health/live:  process is up (no dependencies). Use for liveness probes.
- /health/ready: dependencies reachable (database). Use for readiness/startup probes.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import Settings, get_settings
from app.db.session import get_db_session
from app.modules.health.schemas import LivenessResponse, ReadinessResponse
from app.modules.health.service import check_database

router = APIRouter(prefix="/health", tags=["health"])

APP_VERSION = "0.1.0"


@router.get("/live", response_model=LivenessResponse)
async def liveness(settings: Annotated[Settings, Depends(get_settings)]) -> LivenessResponse:
    return LivenessResponse(service=settings.app_name, version=APP_VERSION)


@router.get(
    "/ready",
    response_model=ReadinessResponse,
    responses={status.HTTP_503_SERVICE_UNAVAILABLE: {"model": ReadinessResponse}},
)
async def readiness(
    response: Response, session: Annotated[AsyncSession, Depends(get_db_session)]
) -> ReadinessResponse:
    db_ok = await check_database(session)
    if not db_ok:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    return ReadinessResponse(
        status="ok" if db_ok else "unavailable",
        checks={"database": "ok" if db_ok else "unavailable"},
    )
