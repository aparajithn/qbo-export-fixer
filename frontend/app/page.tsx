import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-indigo-600">QBO Export Fixer</h1>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
            Stop Fighting QuickBooks Online's Export Limits
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Get reliable, large-scale data exports from QBO—no timeouts, no row limits, no math errors. 
            Built for small businesses that outgrew manual CSV downloads.
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition shadow-lg"
          >
            Start Free Trial
          </Link>
          <p className="text-sm text-gray-500 mt-4">14 days, no credit card required</p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Sound Familiar?
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="text-green-500 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Browser Freezes for 20 Minutes</h4>
                <p className="text-gray-600">Trying to export your General Ledger and the browser just spins and times out.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-green-500 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Hit the 32k Row Limit</h4>
                <p className="text-gray-600">Have to manually download 5 separate CSV files and stitch them together in Excel.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-green-500 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Math Errors in P&L by Class</h4>
                <p className="text-gray-600">Excel totals don't match the sum of rows above them. Have to double-check QBO's math every time.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-green-500 text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Spend 4-8 Hours Every Month</h4>
                <p className="text-gray-600">Fighting with QuickBooks just to get your data out for month-end close.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h3>
          <p className="text-xl text-gray-600">
            QBO Export Fixer bypasses the UI entirely. Set it once, forget it.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-indigo-600">1</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Connect QBO</h4>
            <p className="text-gray-600">60 seconds, secure OAuth</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-indigo-600">2</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Choose Report</h4>
            <p className="text-gray-600">GL, P&L by Class, Balance Sheet, etc.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-indigo-600">3</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Set Schedule</h4>
            <p className="text-gray-600">Monthly, weekly, or one-time</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-indigo-600">4</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Get Files</h4>
            <p className="text-gray-600">Clean, accurate files delivered automatically</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Simple Pricing
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Starter</h4>
            <p className="text-4xl font-bold text-indigo-600 mb-6">$49<span className="text-lg text-gray-500">/mo</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-600">10 scheduled exports/month</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-600">Up to 100k rows per export</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-600">Email delivery</span>
              </li>
            </ul>
            <Link href="/dashboard" className="block w-full text-center px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition">
              Start Free Trial
            </Link>
          </div>
          <div className="bg-indigo-600 rounded-2xl shadow-xl p-8 text-white transform scale-105">
            <h4 className="text-2xl font-bold mb-4">Professional</h4>
            <p className="text-4xl font-bold mb-6">$99<span className="text-lg opacity-80">/mo</span></p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <span className="text-green-300">✓</span>
                <span>Unlimited exports</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-300">✓</span>
                <span>Up to 500k rows per export</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-300">✓</span>
                <span>Priority support</span>
              </li>
            </ul>
            <Link href="/dashboard" className="block w-full text-center px-4 py-2 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition font-semibold">
              Start Free Trial
            </Link>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Enterprise</h4>
            <p className="text-4xl font-bold text-indigo-600 mb-6">Custom</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-600">Multi-company support</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-600">Custom integrations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-600">Dedicated support</span>
              </li>
            </ul>
            <Link href="/dashboard" className="block w-full text-center px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2026 QBO Export Fixer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
