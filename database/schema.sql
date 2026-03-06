-- QBO Export Fixer Database Schema
-- For Supabase (PostgreSQL)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- QBO Connections Table
CREATE TABLE qbo_connections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  qbo_realm_id TEXT NOT NULL,
  access_token TEXT NOT NULL,
  refresh_token TEXT NOT NULL,
  token_expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, qbo_realm_id)
);

-- Export Jobs Table
CREATE TABLE export_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  qbo_connection_id UUID NOT NULL REFERENCES qbo_connections(id) ON DELETE CASCADE,
  report_type TEXT NOT NULL CHECK (report_type IN ('general_ledger', 'profit_loss', 'profit_loss_by_class', 'balance_sheet', 'trial_balance')),
  date_range_start DATE NOT NULL,
  date_range_end DATE NOT NULL,
  schedule_cron TEXT,
  last_run_at TIMESTAMPTZ,
  next_run_at TIMESTAMPTZ,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Export Results Table
CREATE TABLE export_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID NOT NULL REFERENCES export_jobs(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  row_count INTEGER,
  validation_status TEXT CHECK (validation_status IN ('passed', 'failed', 'warnings')),
  validation_notes JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_qbo_connections_user_id ON qbo_connections(user_id);
CREATE INDEX idx_export_jobs_user_id ON export_jobs(user_id);
CREATE INDEX idx_export_jobs_status ON export_jobs(status);
CREATE INDEX idx_export_jobs_next_run ON export_jobs(next_run_at);
CREATE INDEX idx_export_results_job_id ON export_results(job_id);

-- Row Level Security (RLS)
ALTER TABLE qbo_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE export_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE export_results ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own QBO connections"
  ON qbo_connections FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own QBO connections"
  ON qbo_connections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own QBO connections"
  ON qbo_connections FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own export jobs"
  ON export_jobs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own export jobs"
  ON export_jobs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own export results"
  ON export_results FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM export_jobs
      WHERE export_jobs.id = export_results.job_id
      AND export_jobs.user_id = auth.uid()
    )
  );
