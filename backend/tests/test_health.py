from fastapi.testclient import TestClient

from app.main import create_app


def test_liveness_endpoint_reports_process_alive() -> None:
    client = TestClient(create_app())
    response = client.get("/health/live")

    assert response.status_code == 200
    assert response.json() == {"status": "alive"}
