import pandas as pd
import os
from pathlib import Path
from typing import Dict, Any
from datetime import datetime
import logging
from app.services.qbo_client import qbo_client
from app.services.validator import validator
from app.services.database import db
from app.config import settings

logger = logging.getLogger(__name__)


class ExportJobService:
    """Service to handle export job execution"""
    
    def __init__(self):
        # Ensure export directory exists
        self.export_dir = Path(settings.export_files_dir)
        self.export_dir.mkdir(parents=True, exist_ok=True)
    
    async def execute_export(self, job_id: str) -> Dict[str, Any]:
        """
        Execute an export job:
        1. Fetch job details from database
        2. Get QBO connection
        3. Fetch data from QBO API
        4. Validate data
        5. Generate file
        6. Save result
        """
        try:
            # Update job status
            await db.update_export_job(job_id, {"status": "running"})
            
            # Get job details
            job = await db.get_export_job(job_id)
            if not job:
                raise ValueError(f"Job {job_id} not found")
            
            # Get QBO connection
            connection = await db.get_qbo_connection(job['user_id'])
            if not connection:
                raise ValueError("QBO connection not found")
            
            # Check if token needs refresh (simplified - always refresh for safety)
            try:
                tokens = await qbo_client.refresh_tokens(connection['refresh_token'])
                await db.update_qbo_connection(connection['id'], tokens)
                connection.update(tokens)
            except Exception as e:
                logger.warning(f"Token refresh failed: {e}, will try with existing token")
            
            # Fetch data based on report type
            start_date = job['date_range_start']
            end_date = job['date_range_end']
            
            if job['report_type'] == 'general_ledger':
                data = await qbo_client.fetch_general_ledger(
                    connection['access_token'],
                    connection['refresh_token'],
                    connection['qbo_realm_id'],
                    start_date,
                    end_date
                )
            elif job['report_type'] in ['profit_loss', 'profit_loss_by_class']:
                data = await qbo_client.fetch_profit_loss(
                    connection['access_token'],
                    connection['refresh_token'],
                    connection['qbo_realm_id'],
                    start_date,
                    end_date
                )
            else:
                raise ValueError(f"Unsupported report type: {job['report_type']}")
            
            # Validate data
            validation_status, validation_notes = validator.validate_data(data, job['report_type'])
            
            # Generate file
            file_path = await self.generate_file(job_id, job['report_type'], data)
            file_url = f"/exports/{os.path.basename(file_path)}"
            
            # Save result
            result = await db.create_export_result({
                "job_id": job_id,
                "file_url": file_url,
                "row_count": len(data),
                "validation_status": validation_status,
                "validation_notes": validation_notes
            })
            
            # Update job status
            await db.update_export_job(job_id, {
                "status": "completed",
                "last_run_at": datetime.utcnow().isoformat()
            })
            
            return {
                "success": True,
                "job_id": job_id,
                "file_url": file_url,
                "row_count": len(data),
                "validation_status": validation_status,
                "validation_notes": validation_notes
            }
            
        except Exception as e:
            logger.error(f"Export job {job_id} failed: {e}")
            await db.update_export_job(job_id, {"status": "failed"})
            raise
    
    async def generate_file(self, job_id: str, report_type: str, data: list) -> str:
        """Generate CSV/Excel file from data"""
        df = pd.DataFrame(data)
        
        timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
        filename = f"{report_type}_{job_id[:8]}_{timestamp}.csv"
        file_path = self.export_dir / filename
        
        # Save as CSV
        df.to_csv(file_path, index=False)
        
        logger.info(f"Generated export file: {file_path}")
        return str(file_path)


# Singleton
export_service = ExportJobService()
