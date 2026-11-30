.PHONY: up down logs backend-test backend-lint frontend-install frontend-lint frontend-build check
up:
	docker compose up --build
down:
	docker compose down
logs:
	docker compose logs -f --tail=200
backend-test:
	cd backend && pytest
backend-lint:
	cd backend && ruff check .
frontend-install:
	cd frontend && npm install
frontend-lint:
	cd frontend && npm run lint
frontend-build:
	cd frontend && npm run build
check: backend-lint backend-test frontend-lint frontend-build
