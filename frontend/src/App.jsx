import { useState } from "react";
import DashboardStats from "./components/DashboardStats";
import AddLeadForm from "./components/AddLeadForm";
import LeadList from "./components/LeadList";

function App() {
  // Used to trigger refresh of list & stats after adding a lead
  const [refreshKey, setRefreshKey] = useState(0);

  const handleLeadAdded = () => {
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="border-b border-border bg-surface-light/50 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/25">
              L
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">LeadFlow</h1>
              <p className="text-xs text-text-muted">Mini CRM</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-text-muted">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Connected
          </div>
        </div>
      </header>

      {/* ── Main Content ────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Dashboard Stats */}
        <DashboardStats key={refreshKey} />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Add Lead Form */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <AddLeadForm onLeadAdded={handleLeadAdded} />
            </div>
          </div>

          {/* Right: Lead List */}
          <div className="lg:col-span-8">
            <LeadList refreshKey={refreshKey} />
          </div>
        </div>
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-border mt-16 py-6 text-center text-sm text-text-muted">
        <p>LeadFlow — Lead Management System © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
