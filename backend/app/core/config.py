"""
Application configuration settings.

Loads environment variables from the .env file
using pydantic-settings.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Aeropulse AI"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = (
        "AI-Powered Aerospace Operational Intelligence Platform"
    )

    DEBUG: bool = True

    DATABASE_URL: str = "sqlite:///./aeropulse.db"

    NEWS_API_KEY: str = ""
    MAPBOX_TOKEN: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=True,
    )


settings = Settings()