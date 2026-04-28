import { useState } from "react";

const STATUSES = ["New", "Interested", "NotInterested", "Converted"];
const STATUS_META = {
  New: { label: "New", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", icon: "🆕" },
  Interested: { label: "Interested", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", icon: "🔥" },
  NotInterested: { label: "Not Interested", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", icon: "❌" },
  Converted: { label: "Converted", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", icon: "✅" },
};
const SOURCE_META = {
  Call: { icon: "📞", color: "text-blue-400" },
  WhatsApp: { icon: "💬", color: "text-green-400" },
  Field: { icon: "🏢", color: "text-amber-400" },
};

export default function LeadCard({ lead, onStatusChange, onDelete }) {
  const [changingStatus, setChangingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const statusInfo = STATUS_META[lead.status] || STATUS_META.New;
  const sourceInfo = SOURCE_META[lead.source] || SOURCE_META.Call;

  const handleStatusChange = async (newStatus) => {
    setChangingStatus(true);
    setShowStatusMenu(false);
    try {
      await onStatusChange(lead.id, newStatus);
    } finally {
      setChangingStatus(false);
    }
  };

  const handleDeleteClick = () => {
    setConfirmDelete(true);
    // Auto-dismiss confirmation after 4 seconds
    setTimeout(() => setConfirmDelete(false), 4000);
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    setConfirmDelete(false);
    try {
      await onDelete(lead.id);
    } catch (err) {
      console.error("Delete failed:", err);
      setDeleting(false);
    }
  };

  const createdDate = new Date(lead.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className={`glass-card p-5 rounded-2xl animate-fade-in-up transition-all duration-300 hover:border-primary/30 ${deleting ? "opacity-50 scale-95" : ""}`}>
      {/* Header: Name & Delete */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-text-primary truncate">{lead.name}</h3>
          <p className="text-sm text-text-muted flex items-center gap-1.5 mt-0.5">
            📱 {lead.phone}
          </p>
        </div>

        {/* Delete: two-step inline confirmation */}
        {!confirmDelete ? (
          <button
            onClick={handleDeleteClick}
            disabled={deleting}
            className="text-text-muted hover:text-danger transition-colors p-2 rounded-lg hover:bg-danger-bg/40 cursor-pointer"
            title="Delete lead"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 animate-fade-in-up">
            <button
              onClick={handleConfirmDelete}
              className="text-xs bg-danger/90 hover:bg-danger text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs text-text-muted hover:text-text-secondary px-2 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Source & Date */}
      <div className="flex items-center gap-3 mb-4 text-sm">
        <span className={`${sourceInfo.color} flex items-center gap-1`}>
          {sourceInfo.icon} {lead.source}
        </span>
        <span className="text-text-muted">•</span>
        <span className="text-text-muted">{createdDate}</span>
      </div>

      {/* Status Badge & Changer */}
      <div className="flex items-center justify-between relative">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${statusInfo.bg} ${statusInfo.color} ${statusInfo.border}`}>
          {statusInfo.icon} {statusInfo.label}
        </span>

        <div className="relative">
          <button
            onClick={() => setShowStatusMenu(!showStatusMenu)}
            disabled={changingStatus}
            className="text-xs text-text-muted hover:text-primary-light border border-border hover:border-primary/40 px-3 py-1.5 rounded-lg transition-all duration-200 disabled:opacity-50 cursor-pointer"
          >
            {changingStatus ? "Updating..." : "Change Status"}
          </button>

          {showStatusMenu && (
            <div className="absolute right-0 bottom-full mb-2 w-44 bg-surface-light border border-border rounded-xl shadow-2xl z-20 overflow-hidden animate-fade-in-up">
              {STATUSES.filter((s) => s !== lead.status).map((s) => {
                const meta = STATUS_META[s];
                return (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 hover:bg-surface-hover transition-colors cursor-pointer ${meta.color}`}
                  >
                    {meta.icon} {meta.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
