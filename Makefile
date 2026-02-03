# Makefile for Goblin Interview Platform
# Provides convenient shortcuts for common Docker operations

# Keep a stable Compose project name so existing containers are reused
export COMPOSE_PROJECT_NAME ?= goblin-coder-platform

.PHONY: help build up down logs shell test db-shell db-migrate db-seed db-reset clean prod dockerclean

# Default target
help:
	@echo "Goblin Interview Platform - Docker Commands"
	@echo ""
	@echo "Development:"
	@echo "  make up          - Start all services (app + database)"
	@echo "  make down        - Stop all services"
	@echo "  make logs        - View application logs"
	@echo "  make shell       - Open shell in app container"
	@echo "  make build       - Rebuild Docker images"
	@echo ""
	@echo "Database:"
	@echo "  make db-shell    - Open PostgreSQL shell"
	@echo "  make db-migrate  - Run database migrations"
	@echo "  make db-seed     - Seed database with problems"
	@echo "  make db-reset    - Reset database (WARNING: deletes data)"
	@echo "  make db-studio   - Open Prisma Studio"
	@echo ""
	@echo "Testing:"
	@echo "  make test        - Run all tests"
	@echo "  make test-watch  - Run tests in watch mode"
	@echo "  make test-cov    - Run tests with coverage"
	@echo ""
	@echo "Production:"
	@echo "  make prod        - Build and run production image"
	@echo "  make clean       - Remove all containers, volumes, and images"
	@echo ""
	@echo "Tools:"
	@echo "  make pgadmin     - Start pgAdmin for database management"

# ============================================
# DEVELOPMENT
# ============================================

# Build Docker images
build:
	docker-compose -f docker/docker-compose.yml build

# Start all services
up:
	@if [ ! -f .env.local ]; then \
		echo "Creating .env.local from .env.example..."; \
		cp .env.example .env.local; \
		echo "Please edit .env.local with your settings"; \
	fi
	docker-compose -f docker/docker-compose.yml up -d
	@echo ""
	@echo "🚀 Services started!"
	@echo "   App:      http://localhost:3000"
	@echo "   Database: localhost:5432"
	@echo ""
	@echo "Run 'make logs' to view application logs"

# Start with logs attached
up-logs:
	docker-compose -f docker/docker-compose.yml up

# Stop all services
down:
	docker-compose -f docker/docker-compose.yml down

# View logs
logs:
	docker-compose -f docker/docker-compose.yml logs -f app

# Open shell in app container
shell:
	docker-compose -f docker/docker-compose.yml exec app sh

# ============================================
# DATABASE
# ============================================

# Open PostgreSQL shell
db-shell:
	docker-compose -f docker/docker-compose.yml exec db psql -U goblin_user -d goblin_db

# Run migrations
db-migrate:
	docker-compose -f docker/docker-compose.yml exec app npx prisma migrate dev

# Seed database
db-seed:
	docker-compose -f docker/docker-compose.yml exec app npx prisma db seed

# Reset database (WARNING: deletes all data)
db-reset:
	@echo "WARNING: This will delete all data in the database!"
	@read -p "Are you sure? [y/N] " confirm && [ "$$confirm" = "y" ]
	docker-compose -f docker/docker-compose.yml exec app npx prisma migrate reset --force

# Open Prisma Studio (database GUI)
db-studio:
	docker-compose -f docker/docker-compose.yml exec app npx prisma studio

# ============================================
# TESTING
# ============================================

# Run tests
test:
	docker-compose -f docker/docker-compose.yml run --rm test npm test

# Run tests in watch mode
test-watch:
	docker-compose -f docker/docker-compose.yml run --rm test npm run test:watch

# Run tests with coverage
test-cov:
	docker-compose -f docker/docker-compose.yml run --rm test npm run test:coverage

# Run tests locally (without Docker)
test-local:
	npm test

# ============================================
# PRODUCTION
# ============================================

# Build production image
prod-build:
	docker build -f docker/Dockerfile --target production -t goblin-platform:prod .

# Run production build
prod:
	docker-compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d

# ============================================
# TOOLS
# ============================================

# Start pgAdmin
pgadmin:
	docker-compose -f docker/docker-compose.yml --profile tools up -d pgadmin
	@echo "pgAdmin available at http://localhost:5050"
	@echo "Login: admin@goblin.local / admin"

# ============================================
# CLEANUP
# ============================================

# Remove all containers and volumes
clean:
	@echo "WARNING: This will remove all containers and volumes!"
	@read -p "Are you sure? [y/N] " confirm && [ "$$confirm" = "y" ]
	docker-compose -f docker/docker-compose.yml down -v --remove-orphans
	docker rmi goblin-platform:prod 2>/dev/null || true

# Remove all containers and volumes for this project
dockerclean:
	docker-compose -f docker/docker-compose.yml down -v --remove-orphans

# Remove everything including images
clean-all: clean
	docker-compose -f docker/docker-compose.yml down --rmi all -v --remove-orphans

# ============================================
# QUICK START
# ============================================

# First time setup
init:
	@echo "🚀 Initializing Goblin Interview Platform..."
	@if [ ! -f .env.local ]; then \
		cp .env.example .env.local; \
		echo "Created .env.local - please edit with your settings"; \
	fi
	docker-compose -f docker/docker-compose.yml build
	docker-compose -f docker/docker-compose.yml up -d
	@echo "Waiting for database..."
	@sleep 5
	docker-compose -f docker/docker-compose.yml exec app npx prisma migrate deploy
	docker-compose -f docker/docker-compose.yml exec app npx prisma db seed || true
	@echo ""
	@echo "✅ Setup complete!"
	@echo "   App running at: http://localhost:3000"
