"""
Main entry point for Aeropulse AI.
"""

from fastapi import FastAPI

from app.api.v1.router import api_router
from app.core.config import settings
from app.core.logging import logger, setup_logging

setup_logging()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=settings.APP_DESCRIPTION,
)

app.include_router(api_router, prefix="/api/v1")


@app.get("/")
async def root():
    logger.info("Root endpoint accessed")

    return {
        "message": "Welcome to Aeropulse AI 🚀"
    }