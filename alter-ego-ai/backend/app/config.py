from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # OpenAI Configuration
    openai_api_key: Optional[str] = None
    openai_model: str = "gpt-4o-mini"
    
    # Backend Configuration
    backend_host: str = "0.0.0.0"
    backend_port: int = 8000
    database_url: str = "sqlite:///./alter_ego.db"
    
    # Frontend Configuration
    frontend_url: str = "http://localhost:5173"
    
    # Simulation Mode
    simulation_mode: bool = True
    
    @property
    def is_openai_configured(self) -> bool:
        """Check if OpenAI API key is configured."""
        return self.openai_api_key is not None and self.openai_api_key != "your_api_key_here"
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
