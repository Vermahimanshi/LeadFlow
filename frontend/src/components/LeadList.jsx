import { useEffect, useState, useCallback } from "react";
import { fetchLeads, updateLeadStatus, deleteLead } from "../api/leads";
import LeadCard from "./LeadCard";
import SearchFilter from "./SearchFilter";

export default function LeadList({ refreshKey }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLeads({
        search: search || undefined,
        status: statusFilter || undefined,
        source: sourceFilter || undefined,
      });
      setLeads(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, sourceFilter]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads, refreshKey]);

  // Debounce search
  const [searchDebounce, setSearchDebounce] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchDebounce), 400);
    return () => clearTimeout(timer);
  }, [searchDebounce]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateLeadStatus(id, newStatus);
      loadLeads();
    } catch (err) {
      alert("Failed to update status: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteLead(id);
      loadLeads();
    } catch (err) {
      alert("Failed to delete lead: " + err.message);
    }
  };

  return (
    <div>
      <SearchFilter
        search={searchDebounce}
        onSearchChange={setSearchDebounce}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sourceFilter={sourceFilter}
        onSourceChange={setSourceFilter}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
          <span className="bg-gradient-to-r from-indigo-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center text-sm">
            📋
          </span>
          Lead List
        </h2>
        {!loading && (
          <span className="text-sm text-text-muted">
            {leads.length} lead{leads.length !== 1 ? "s" : ""} found
          </span>
        )}
      </div>

      {/* States */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="glass-card p-5 rounded-2xl h-40 animate-shimmer" />
          ))}
        </div>
      )}

      {error && (
        <div className="glass-card p-8 rounded-2xl text-center">
          <p className="text-danger text-lg mb-2">⚠️ Error</p>
          <p className="text-text-muted text-sm">{error}</p>
          <button onClick={loadLeads} className="mt-4 px-4 py-2 rounded-xl bg-primary/20 text-primary-light hover:bg-primary/30 transition-colors text-sm cursor-pointer">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && leads.length === 0 && (
        <div className="glass-card p-12 rounded-2xl text-center">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-text-secondary text-lg font-medium">No leads found</p>
          <p className="text-text-muted text-sm mt-1">
            {search || statusFilter || sourceFilter
              ? "Try adjusting your filters"
              : "Add your first lead using the form above"}
          </p>
        </div>
      )}

      {!loading && !error && leads.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
