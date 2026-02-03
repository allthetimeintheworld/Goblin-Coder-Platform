#!/bin/bash
# Docker Migration Test Script
# Validates that the Docker setup is correct before and after migration

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
TESTS_PASSED=0
TESTS_FAILED=0

# Test function
test_check() {
    local description="$1"
    local command="$2"
    
    echo -n "Testing: $description... "
    
    if eval "$command" > /dev/null 2>&1; then
        echo -e "${GREEN}PASSED${NC}"
        TESTS_PASSED=$((TESTS_PASSED + 1))
    else
        echo -e "${RED}FAILED${NC}"
        TESTS_FAILED=$((TESTS_FAILED + 1))
    fi
}

echo "======================================"
echo "Goblin Platform Docker Migration Tests"
echo "======================================"
echo ""

# ============================================
# Phase 1: Pre-requisite Checks
# ============================================
echo -e "${YELLOW}Phase 1: Pre-requisites${NC}"

test_check "Docker is installed" "docker --version"
test_check "Docker Compose is installed" "docker-compose --version"
test_check "Docker daemon is running" "docker info"

echo ""

# ============================================
# Phase 2: Configuration File Checks
# ============================================
echo -e "${YELLOW}Phase 2: Configuration Files${NC}"

test_check "Dockerfile exists" "[ -f docker/Dockerfile ]"
test_check "docker-compose.yml exists" "[ -f docker/docker-compose.yml ]"
test_check "docker-compose.prod.yml exists" "[ -f docker/docker-compose.prod.yml ]"
test_check ".dockerignore exists" "[ -f .dockerignore ]"
test_check ".env.example exists" "[ -f .env.example ]"
test_check "Makefile exists" "[ -f Makefile ]"
test_check "prisma/schema.prisma exists" "[ -f prisma/schema.prisma ]"

echo ""

# ============================================
# Phase 3: Dockerfile Validation
# ============================================
echo -e "${YELLOW}Phase 3: Dockerfile Validation${NC}"

test_check "Dockerfile has deps stage" "grep -q 'AS deps' docker/Dockerfile"
test_check "Dockerfile has development stage" "grep -q 'AS development' docker/Dockerfile"
test_check "Dockerfile has builder stage" "grep -q 'AS builder' docker/Dockerfile"
test_check "Dockerfile has production stage" "grep -q 'AS production' docker/Dockerfile"
test_check "Dockerfile uses node:20-alpine" "grep -q 'node:20-alpine' docker/Dockerfile"
test_check "Dockerfile runs prisma generate" "grep -q 'prisma generate' docker/Dockerfile"

echo ""

# ============================================
# Phase 4: Docker Compose Validation
# ============================================
echo -e "${YELLOW}Phase 4: Docker Compose Validation${NC}"

test_check "docker-compose.yml is valid YAML" "docker-compose -f docker/docker-compose.yml config -q"
test_check "Compose has db service" "grep -q 'db:' docker/docker-compose.yml"
test_check "Compose has app service" "grep -q 'app:' docker/docker-compose.yml"
test_check "Compose has postgres image" "grep -q 'postgres:' docker/docker-compose.yml"
test_check "Compose has healthcheck" "grep -q 'healthcheck:' docker/docker-compose.yml"
test_check "Compose has volume mounts for dev" "grep -q '../src:/app/src' docker/docker-compose.yml"

echo ""

# ============================================
# Phase 5: Source Code Checks
# ============================================
echo -e "${YELLOW}Phase 5: Source Code${NC}"

test_check "Health endpoint exists" "[ -f src/app/api/health/route.ts ]"
test_check "package.json has required scripts" "grep -q '\"dev\":' package.json"
test_check "next.config.js has standalone output" "grep -q 'standalone' next.config.js"

echo ""

# ============================================
# Phase 6: Build Test (Optional - takes time)
# ============================================
if [ "$1" == "--full" ]; then
    echo -e "${YELLOW}Phase 6: Docker Build Test${NC}"
    
    echo "Building Docker images (this may take a few minutes)..."
    test_check "Development image builds" "docker-compose -f docker/docker-compose.yml build app"
    
    echo ""
fi

# ============================================
# Summary
# ============================================
echo "======================================"
echo "Test Summary"
echo "======================================"
echo -e "Passed: ${GREEN}$TESTS_PASSED${NC}"
echo -e "Failed: ${RED}$TESTS_FAILED${NC}"
echo ""

if [ $TESTS_FAILED -eq 0 ]; then
    echo -e "${GREEN}All tests passed! Docker migration is ready.${NC}"
    exit 0
else
    echo -e "${RED}Some tests failed. Please fix the issues above.${NC}"
    exit 1
fi
