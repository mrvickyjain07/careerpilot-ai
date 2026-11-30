from app.workers.celery_app import celery_app


@celery_app.task(name="careerpilot.health.ping")
def ping() -> dict[str, str]:
    """Smoke-test task; replace with bounded, idempotent workflow tasks."""
    return {"status": "ok"}
