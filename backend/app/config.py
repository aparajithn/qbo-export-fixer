from pydantic_settings import BaseSettings
from typing import Literal


class Settings(BaseSettings):
    # QuickBooks Online
    qbo_client_id: str
    qbo_client_secret: str
    qbo_redirect_uri: str
    qbo_environment: Literal["sandbox", "production"] = "sandbox"
    
    # Supabase
    supabase_url: str
    supabase_key: str
    supabase_service_key: str
    
    # App
    secret_key: str
    frontend_url: str = "http://localhost:3000"
    api_base_url: str = "http://localhost:8000"
    
    # Storage
    export_files_dir: str = "./exports"
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
