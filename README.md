# QBO Export Fixer

**Stop Fighting QuickBooks Online's Export Limits**

QBO Export Fixer is a reliable, large-scale data export service for QuickBooks Online. Built for small B2B businesses that outgrew manual CSV downloads.

## Problem

Small businesses using QuickBooks Online face critical data export failures:

- **Browser timeouts** on large exports (20+ minutes freeze)
- **Row limits** force manual file stitching (32k Excel, 65k CSV)
- **Math errors** in exported reports (totals ≠ sum of rows)
- **4-8 hours/month** wasted fighting with QBO during month-end close

## Solution

QBO Export Fixer bypasses the UI entirely using the QuickBooks API:

✓ Scheduled exports (monthly, weekly, one-time)  
✓ Handles 100k+ rows reliably  
✓ Validates data integrity (catches math errors)  
✓ Delivers clean CSV/Excel files  
✓ Set it once, forget it

## Features

- **QuickBooks Online Integration**: Secure OAuth2 connection
- **Scheduled Exports**: Automated recurring exports via cron
- **Large Dataset Support**: API-powered pagination (no row limits)
- **Data Validation**: Catches discrepancies and math errors
- **Multiple Report Types**:
  - General Ledger
  - Profit & Loss
  - Profit & Loss by Class
  - Balance Sheet
  - Trial Balance

## Tech Stack

### Backend
- **Python FastAPI** - Fast, async API framework
- **QuickBooks Online Python SDK** - Official SDK for QBO integration
- **Pandas** - Data validation and manipulation
- **Supabase** - PostgreSQL database and authentication

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

### Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting (optional)
- **Supabase** - Database + Auth

## Setup

### Prerequisites

1. QuickBooks Online Developer Account (for OAuth credentials)
2. Supabase Project (for database)
3. Node.js 18+ and Python 3.9+

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Configure environment variables in `.env`:
```
QBO_CLIENT_ID=your_quickbooks_client_id
QBO_CLIENT_SECRET=your_quickbooks_client_secret
QBO_REDIRECT_URI=http://localhost:8000/api/auth/callback
QBO_ENVIRONMENT=sandbox

SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_role_key

SECRET_KEY=your-secret-key-here
FRONTEND_URL=http://localhost:3000
```

6. Run the backend:
```bash
uvicorn app.main:app --reload
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
```

4. Run the frontend:
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

### Database Setup

1. Create a Supabase project at https://supabase.com

2. Run the schema in the SQL Editor:
```bash
cat database/schema.sql
```

3. Copy the SQL and paste it into Supabase SQL Editor, then run it

## QuickBooks Setup

1. Create a QuickBooks Online Developer account at https://developer.intuit.com
2. Create a new app
3. Get your Client ID and Client Secret
4. Set redirect URI to `http://localhost:8000/api/auth/callback` (for development)
5. Enable the "Accounting" scope

## Usage

1. **Connect QuickBooks**:
   - Navigate to Dashboard
   - Click "Connect QuickBooks Online"
   - Authorize the app

2. **Create Export Job**:
   - Click "Create New Export"
   - Select report type (GL, P&L, etc.)
   - Choose date range
   - Optionally set a schedule (cron format)
   - Click "Create Export Job"

3. **Download Export**:
   - View job status on Dashboard
   - Click "Run Now" for immediate export
   - Download file when status is "completed"

## API Endpoints

### Authentication
- `GET /api/auth/connect?user_id={id}` - Initiate QBO OAuth
- `GET /api/auth/callback` - OAuth callback
- `GET /api/auth/status?user_id={id}` - Check connection status

### Exports
- `POST /api/exports/jobs?user_id={id}` - Create export job
- `GET /api/exports/jobs?user_id={id}` - List user's jobs
- `GET /api/exports/jobs/{job_id}` - Get job details
- `POST /api/exports/jobs/{job_id}/run` - Trigger job manually

## Deployment

### Frontend (Vercel)

```bash
cd frontend
vercel --prod
```

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_FRONTEND_URL`

### Backend (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables from `.env.example`

## Known Limitations (MVP)

- Single user authentication (no multi-user support yet)
- Manual token refresh (QBO tokens expire after 1 hour)
- Local file storage (no S3/cloud storage)
- No email notifications (download from dashboard only)
- No scheduled job runner (must trigger manually)

## Roadmap

- [ ] Multi-user authentication (Supabase Auth)
- [ ] Automated token refresh
- [ ] Email delivery of exports
- [ ] Cloud storage (S3/Google Drive integration)
- [ ] Celery background workers for scheduled jobs
- [ ] Advanced report customization
- [ ] Multi-company support

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

**Built for small businesses tired of fighting with QuickBooks Online exports.**
