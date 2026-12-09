"""Versioned API router. Feature modules register their routers here."""

from fastapi import APIRouter

api_router = APIRouter(prefix="/api/v1")

# Phase 2+: api_router.include_router(<module>.router)
