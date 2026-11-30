from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings


def create_app() -> FastAPI:
    assert "*" not in settings.cors_origins, (
        "Wildcard CORS origin is incompatible with allow_credentials=True. "
        "Set ALLOWED_ORIGINS to explicit origins."
    )
    app = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        description="CareerPilot AI API starter. Product modules are added phase by phase.",
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type", "Idempotency-Key", "X-Request-ID"],
    )
    app.include_router(api_router)

    @app.get("/", include_in_schema=False)
    async def root() -> dict[str, str]:
        return {"service": settings.app_name, "status": "starter"}

    return app


app = create_app()
