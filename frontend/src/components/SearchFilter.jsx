export default function SearchFilter({ search, onSearchChange, statusFilter, onStatusChange, sourceFilter, onSourceChange }) {
  return (
    <div className="glass-card p-5 rounded-2xl mb-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-light border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 text-sm"
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-surface-light border border-border text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 text-sm cursor-pointer"
        >
          <option value="">All Statuses</option>
          <option value="New">🆕 New</option>
          <option value="Interested">🔥 Interested</option>
          <option value="NotInterested">❌ Not Interested</option>
          <option value="Converted">✅ Converted</option>
        </select>

        {/* Source Filter */}
        <select
          value={sourceFilter}
          onChange={(e) => onSourceChange(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-surface-light border border-border text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 text-sm cursor-pointer"
        >
          <option value="">All Sources</option>
          <option value="Call">📞 Call</option>
          <option value="WhatsApp">💬 WhatsApp</option>
          <option value="Field">🏢 Field</option>
        </select>
      </div>
    </div>
  );
}
