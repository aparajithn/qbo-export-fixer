from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import RedirectResponse
from app.services.qbo_client import qbo_client
from app.services.database import db
from app.config import settings
from datetime import datetime
import secrets
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/auth", tags=["auth"])


# In-memory state storage (in production, use Redis/database)
auth_states = {}


@router.get("/connect")
async def connect_qbo(user_id: str):
    """
    Initiate QBO OAuth flow
    """
    try:
        # Generate random state for CSRF protection
        state = secrets.token_urlsafe(32)
        auth_states[state] = {"user_id": user_id, "created_at": datetime.utcnow()}
        
        # Get authorization URL
        auth_url = qbo_client.get_authorization_url(state)
        
        return {
            "auth_url": auth_url,
            "state": state
        }
    except Exception as e:
        logger.error(f"Error initiating QBO OAuth: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/callback")
async def oauth_callback(
    code: str = Query(...),
    state: str = Query(...),
    realmId: str = Query(...)
):
    """
    Handle QBO OAuth callback
    """
    try:
        # Validate state
        if state not in auth_states:
            raise HTTPException(status_code=400, detail="Invalid state parameter")
        
        user_id = auth_states[state]["user_id"]
        del auth_states[state]  # Clean up
        
        # Exchange code for tokens
        tokens = await qbo_client.exchange_code_for_tokens(code, realmId)
        
        # Save connection to database
        connection_data = {
            "user_id": user_id,
            "qbo_realm_id": realmId,
            "access_token": tokens["access_token"],
            "refresh_token": tokens["refresh_token"],
            "token_expires_at": tokens["token_expires_at"]
        }
        
        await db.create_qbo_connection(connection_data)
        
        # Redirect to frontend success page
        return RedirectResponse(
            url=f"{settings.frontend_url}/dashboard?qbo_connected=true"
        )
        
    except Exception as e:
        logger.error(f"OAuth callback error: {e}")
        return RedirectResponse(
            url=f"{settings.frontend_url}/dashboard?error={str(e)}"
        )


@router.get("/status")
async def check_connection_status(user_id: str):
    """Check if user has a connected QBO account"""
    try:
        connection = await db.get_qbo_connection(user_id)
        
        return {
            "connected": connection is not None,
            "realm_id": connection.get("qbo_realm_id") if connection else None
        }
    except Exception as e:
        logger.error(f"Error checking connection status: {e}")
        raise HTTPException(status_code=500, detail=str(e))
