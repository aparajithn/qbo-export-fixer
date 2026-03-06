'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const MOCK_USER_ID = 'demo-user-123';

export default function Setup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    report_type: 'general_ledger',
    date_range_start: '',
    date_range_end: '',
    schedule_cron: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/exports/jobs?user_id=${MOCK_USER_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Export job created successfully!');
        router.push('/dashboard');
      } else {
        const error = await response.json();
        alert(`Error: ${error.detail}`);
      }
    } catch (error) {
      console.error('Error creating job:', error);
      alert('Failed to create export job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Create Export Job</h1>
            <Link
              href="/dashboard"
              className="text-indigo-600 hover:text-indigo-700"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Report Type */}
            <div>
              <label htmlFor="report_type" className="block text-sm font-medium text-gray-700 mb-2">
                Report Type
              </label>
              <select
                id="report_type"
                value={formData.report_type}
                onChange={(e) => setFormData({ ...formData, report_type: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              >
                <option value="general_ledger">General Ledger</option>
                <option value="profit_loss">Profit & Loss</option>
                <option value="profit_loss_by_class">Profit & Loss by Class</option>
                <option value="balance_sheet">Balance Sheet</option>
                <option value="trial_balance">Trial Balance</option>
              </select>
            </div>

            {/* Date Range Start */}
            <div>
              <label htmlFor="date_range_start" className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                id="date_range_start"
                value={formData.date_range_start}
                onChange={(e) => setFormData({ ...formData, date_range_start: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            {/* Date Range End */}
            <div>
              <label htmlFor="date_range_end" className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                id="date_range_end"
                value={formData.date_range_end}
                onChange={(e) => setFormData({ ...formData, date_range_end: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            {/* Schedule (Optional) */}
            <div>
              <label htmlFor="schedule_cron" className="block text-sm font-medium text-gray-700 mb-2">
                Schedule (Optional)
              </label>
              <input
                type="text"
                id="schedule_cron"
                value={formData.schedule_cron}
                onChange={(e) => setFormData({ ...formData, schedule_cron: e.target.value })}
                placeholder="e.g., 0 9 1 * * (monthly on 1st at 9am) - Leave blank for one-time export"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="mt-2 text-sm text-gray-500">
                Leave blank for a one-time export. Use cron format for recurring exports.
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating...' : 'Create Export Job'}
              </button>
              <Link
                href="/dashboard"
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold text-center"
              >
                Cancel
              </Link>
            </div>
          </form>

          {/* Help Text */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">How it works:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Select the report type you want to export</li>
              <li>• Choose the date range for the export</li>
              <li>• Optionally set a schedule for recurring exports</li>
              <li>• If no schedule is set, the export will run immediately</li>
              <li>• You can download the file from the dashboard once it's complete</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
