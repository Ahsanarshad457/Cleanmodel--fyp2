from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str

    # JWT
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Google OAuth2
    GOOGLE_CLIENT_ID: str
    GOOGLE_CLIENT_SECRET: str

    # GitHub OAuth2
    GITHUB_CLIENT_ID: str
    GITHUB_CLIENT_SECRET: str

    # Frontend URL
    FRONTEND_URL: str = "http://localhost:5173"

    # Admin emails (used to auto-assign admin role on register/OAuth)
    ADMIN_EMAILS: str = "admin@cleanmodel.com"

    def get_admin_emails(self) -> List[str]:
        return [e.strip().lower() for e in self.ADMIN_EMAILS.split(",")]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
