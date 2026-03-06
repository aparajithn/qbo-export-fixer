'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Mock user ID for MVP (in production, use real auth)
const MOCK_USER_ID = 'demo-user-123';

interface ExportJob {
  id: string;
  report_type: string;
  date_range_start: string;
  date_range_end: string;
  status: string;
  created_at: string;
  last_run_at?: string;
}

interface ConnectionStatus {
  connected: boolean;
  realm_id?: string;
}

export default function Dashboard() {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({ connected: false });
  const [jobs, setJobs] = useState<ExportJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkConnectionStatus();
    fetchJobs();
  }, []);

  const checkConnectionStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/status?user_id=${MOCK_USER_ID}`);
      const data = await response.json();
      setConnectionStatus(data);
    } catch (error) {
      console.error('Error checking connection status:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await fetch(`${API_URL}/api/exports/jobs?user_id=${MOCK_USER_ID}`);
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const connectQBO = async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/connect?user_id=${MOCK_USER_ID}`);
      const data = await response.json();
      window.location.href = data.auth_url;
    } catch (error) {
      console.error('Error connecting QBO:', error);
    }
  };

  const triggerJob = async (jobId: string) => {
    try {
      await fetch(`${API_URL}/api/exports/jobs/${jobId}/run`, {
        method: 'POST'
      });
      alert('Job triggered successfully!');
      fetchJobs();
    } catch (error) {
      console.error('Error triggering job:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <Link
              href="/"
              className="text-indigo-600 hover:text-indigo-700"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Connection Status */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">QuickBooks Connection</h2>
          {connectionStatus.connected ? (
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Connected to QuickBooks Online (Company ID: {connectionStatus.realm_id})</span>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 mb-4">You need to connect your QuickBooks Online account to get started.</p>
              <button
                onClick={connectQBO}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
              >
                Connect QuickBooks Online
              </button>
            </div>
          )}
        </div>

        {/* Create New Export */}
        {connectionStatus.connected && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Export Jobs</h2>
              <Link
                href="/dashboard/setup"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
              >
                + Create New Export
              </Link>
            </div>
          </div>
        )}

        {/* Export Jobs List */}
        {connectionStatus.connected && jobs.length > 0 && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Report Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date Range
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Run
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {job.report_type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {job.date_range_start} to {job.date_range_end}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        job.status === 'completed' ? 'bg-green-100 text-green-800' :
                        job.status === 'running' ? 'bg-blue-100 text-blue-800' :
                        job.status === 'failed' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {job.last_run_at ? new Date(job.last_run_at).toLocaleString() : 'Never'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => triggerJob(job.id)}
                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                      >
                        Run Now
                      </button>
                      <Link
                        href={`/dashboard/jobs/${job.id}`}
                        className="text-gray-600 hover:text-gray-900"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Empty State */}
        {connectionStatus.connected && jobs.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Export Jobs Yet</h3>
            <p className="text-gray-600 mb-6">Create your first export job to get started.</p>
            <Link
              href="/dashboard/setup"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Create Export Job
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
