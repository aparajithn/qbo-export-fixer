from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime, date


class QBOConnection(BaseModel):
    id: Optional[str] = None
    user_id: str
    qbo_realm_id: str
    access_token: str
    refresh_token: str
    token_expires_at: datetime
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class ExportJobCreate(BaseModel):
    report_type: Literal[
        "general_ledger",
        "profit_loss",
        "profit_loss_by_class",
        "balance_sheet",
        "trial_balance"
    ]
    date_range_start: date
    date_range_end: date
    schedule_cron: Optional[str] = None  # e.g., "0 9 1 * *" for monthly on 1st at 9am


class ExportJob(BaseModel):
    id: str
    user_id: str
    qbo_connection_id: str
    report_type: str
    date_range_start: date
    date_range_end: date
    schedule_cron: Optional[str] = None
    last_run_at: Optional[datetime] = None
    next_run_at: Optional[datetime] = None
    status: Literal["pending", "running", "completed", "failed"] = "pending"
    created_at: datetime
    updated_at: datetime


class ExportResult(BaseModel):
    id: str
    job_id: str
    file_url: str
    row_count: int
    validation_status: Literal["passed", "failed", "warnings"]
    validation_notes: Optional[dict] = None
    created_at: datetime


class OAuthCallbackParams(BaseModel):
    code: str
    state: str
    realmId: str
