from supabase import create_client, Client
from app.config import settings
from typing import Optional, List, Dict, Any
from datetime import datetime
import logging

logger = logging.getLogger(__name__)


class Database:
    def __init__(self):
        self.client: Client = create_client(
            settings.supabase_url,
            settings.supabase_service_key
        )
    
    # QBO Connections
    async def create_qbo_connection(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new QBO connection"""
        result = self.client.table("qbo_connections").insert(data).execute()
        return result.data[0] if result.data else None
    
    async def get_qbo_connection(self, user_id: str) -> Optional[Dict[str, Any]]:
        """Get QBO connection for a user"""
        result = self.client.table("qbo_connections")\
            .select("*")\
            .eq("user_id", user_id)\
            .order("created_at", desc=True)\
            .limit(1)\
            .execute()
        return result.data[0] if result.data else None
    
    async def update_qbo_connection(self, connection_id: str, data: Dict[str, Any]) -> Dict[str, Any]:
        """Update QBO connection (e.g., refresh tokens)"""
        data["updated_at"] = datetime.utcnow().isoformat()
        result = self.client.table("qbo_connections")\
            .update(data)\
            .eq("id", connection_id)\
            .execute()
        return result.data[0] if result.data else None
    
    # Export Jobs
    async def create_export_job(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new export job"""
        result = self.client.table("export_jobs").insert(data).execute()
        return result.data[0] if result.data else None
    
    async def get_export_job(self, job_id: str) -> Optional[Dict[str, Any]]:
        """Get export job by ID"""
        result = self.client.table("export_jobs")\
            .select("*")\
            .eq("id", job_id)\
            .execute()
        return result.data[0] if result.data else None
    
    async def get_user_export_jobs(self, user_id: str) -> List[Dict[str, Any]]:
        """Get all export jobs for a user"""
        result = self.client.table("export_jobs")\
            .select("*")\
            .eq("user_id", user_id)\
            .order("created_at", desc=True)\
            .execute()
        return result.data or []
    
    async def update_export_job(self, job_id: str, data: Dict[str, Any]) -> Dict[str, Any]:
        """Update export job status"""
        data["updated_at"] = datetime.utcnow().isoformat()
        result = self.client.table("export_jobs")\
            .update(data)\
            .eq("id", job_id)\
            .execute()
        return result.data[0] if result.data else None
    
    async def get_pending_jobs(self) -> List[Dict[str, Any]]:
        """Get all pending scheduled jobs"""
        now = datetime.utcnow().isoformat()
        result = self.client.table("export_jobs")\
            .select("*")\
            .eq("status", "pending")\
            .lte("next_run_at", now)\
            .execute()
        return result.data or []
    
    # Export Results
    async def create_export_result(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Create export result"""
        result = self.client.table("export_results").insert(data).execute()
        return result.data[0] if result.data else None
    
    async def get_job_results(self, job_id: str) -> List[Dict[str, Any]]:
        """Get all results for a job"""
        result = self.client.table("export_results")\
            .select("*")\
            .eq("job_id", job_id)\
            .order("created_at", desc=True)\
            .execute()
        return result.data or []


# Singleton instance
db = Database()
