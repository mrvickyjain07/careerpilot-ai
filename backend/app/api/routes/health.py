from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health/live", summary="Liveness probe")
async def liveness() -> dict[str, str]:
    """Report that the API process is running; this is not a dependency readiness check."""
    return {"status": "alive"}


@router.get("/health/ready", summary="Readiness placeholder")
async def readiness() -> dict[str, str]:
    """Placeholder until database, queue and storage dependency checks are implemented."""
    return {"status": "not_configured", "detail": "Readiness checks are not implemented yet."}
