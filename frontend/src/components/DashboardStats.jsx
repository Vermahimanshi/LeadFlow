import { useEffect, useState } from "react";
import { fetchStats } from "../api/leads";

const STAT_CARDS = [
  { key: "total", label: "Total Leads", icon: "👥", gradient: "from-indigo-500 to-purple-600" },
  { key: "new", label: "New", icon: "🆕", gradient: "from-blue-500 to-cyan-500" },
  { key: "interested", label: "Interested", icon: "🔥", gradient: "from-amber-500 to-orange-500" },
  { key: "converted", label: "Converted", icon: "✅", gradient: "from-emerald-500 to-green-500" },
  { key: "notInterested", label: "Not Interested", icon: "❌", gradient: "from-red-500 to-rose-500" },
];

export default function DashboardStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    try {
      const data = await fetchStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
    // Refresh stats every 10 seconds
    const interval = setInterval(loadStats, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {STAT_CARDS.map((c) => (
          <div key={c.key} className="glass-card p-5 animate-shimmer h-28 rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {STAT_CARDS.map((card, i) => (
        <div
          key={card.key}
          className="glass-card p-5 rounded-2xl hover:scale-[1.03] transition-transform duration-300 animate-fade-in-up"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl">{card.icon}</span>
            <span
              className={`h-2 w-2 rounded-full bg-gradient-to-r ${card.gradient}`}
              style={{ animation: "pulse-ring 2s infinite" }}
            />
          </div>
          <p className="text-3xl font-bold text-text-primary">
            {stats?.[card.key] ?? 0}
          </p>
          <p className="text-sm text-text-muted mt-1">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
