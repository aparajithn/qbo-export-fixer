from fastapi import APIRouter, HTTPException, BackgroundTasks
from app.models.schemas import ExportJobCreate, ExportJob
from app.services.database import db
from app.services.export_job import export_service
from typing import List
import logging
from datetime import datetime

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/exports", tags=["exports"])


@router.post("/jobs")
async def create_export_job(
    job_data: ExportJobCreate,
    user_id: str,
    background_tasks: BackgroundTasks
):
    """
    Create a new export job
    If schedule_cron is null, run immediately
    """
    try:
        # Check if user has QBO connection
        connection = await db.get_qbo_connection(user_id)
        if not connection:
            raise HTTPException(
                status_code=400,
                detail="No QuickBooks connection found. Please connect your account first."
            )
        
        # Create job
        job_dict = {
            "user_id": user_id,
            "qbo_connection_id": connection["id"],
            "report_type": job_data.report_type,
            "date_range_start": job_data.date_range_start.isoformat(),
            "date_range_end": job_data.date_range_end.isoformat(),
            "schedule_cron": job_data.schedule_cron,
            "status": "pending"
        }
        
        job = await db.create_export_job(job_dict)
        
        # If no schedule (one-time export), run immediately in background
        if not job_data.schedule_cron:
            background_tasks.add_task(export_service.execute_export, job["id"])
        
        return {
            "job_id": job["id"],
            "status": "pending",
            "message": "Export job created successfully"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating export job: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/jobs")
async def get_user_jobs(user_id: str) -> List[dict]:
    """Get all export jobs for a user"""
    try:
        jobs = await db.get_user_export_jobs(user_id)
        return jobs
    except Exception as e:
        logger.error(f"Error fetching user jobs: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/jobs/{job_id}")
async def get_job_details(job_id: str):
    """Get job details including results"""
    try:
        job = await db.get_export_job(job_id)
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        results = await db.get_job_results(job_id)
        
        return {
            "job": job,
            "results": results
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching job details: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/jobs/{job_id}/run")
async def trigger_job_manually(job_id: str, background_tasks: BackgroundTasks):
    """Manually trigger a job to run immediately"""
    try:
        job = await db.get_export_job(job_id)
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        if job["status"] == "running":
            raise HTTPException(status_code=400, detail="Job is already running")
        
        # Reset to pending and run
        await db.update_export_job(job_id, {"status": "pending"})
        background_tasks.add_task(export_service.execute_export, job_id)
        
        return {
            "message": "Job triggered successfully",
            "job_id": job_id
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error triggering job: {e}")
        raise HTTPException(status_code=500, detail=str(e))
