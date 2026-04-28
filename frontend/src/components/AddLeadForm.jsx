import { useState } from "react";
import { createLead } from "../api/leads";

const SOURCES = ["Call", "WhatsApp", "Field"];

const SOURCE_ICONS = {
  Call: "📞",
  WhatsApp: "💬",
  Field: "🏢",
};

export default function AddLeadForm({ onLeadAdded }) {
  const [form, setForm] = useState({ name: "", phone: "", source: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.trim()) {
      errs.phone = "Phone is required";
    } else if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      errs.phone = "Phone number must be exactly 10 digits";
    }
    if (!form.source) errs.source = "Select a source";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      await createLead(form);
      setForm({ name: "", phone: "", source: "" });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      onLeadAdded?.();
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="glass-card p-6 rounded-2xl mb-8 animate-fade-in-up">
      <h2 className="text-xl font-bold text-text-primary mb-1 flex items-center gap-2">
        <span className="bg-gradient-to-r from-indigo-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center text-sm">
          ➕
        </span>
        Add New Lead
      </h2>
      <p className="text-sm text-text-muted mb-5">Fill in the details to create a new lead</p>

      {success && (
        <div className="bg-success-bg/60 border border-success/30 text-success rounded-xl px-4 py-3 mb-4 text-sm flex items-center gap-2 animate-fade-in-up">
          ✅ Lead added successfully!
        </div>
      )}

      {errors.submit && (
        <div className="bg-danger-bg/60 border border-danger/30 text-danger rounded-xl px-4 py-3 mb-4 text-sm animate-fade-in-up">
          {errors.submit}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="lead-name" className="block text-sm font-medium text-text-secondary mb-1.5">
            Full Name
          </label>
          <input
            id="lead-name"
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full px-4 py-3 rounded-xl bg-surface-light border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 ${
              errors.name ? "border-danger" : "border-border"
            }`}
          />
          {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="lead-phone" className="block text-sm font-medium text-text-secondary mb-1.5">
            Phone Number
          </label>
          <input
            id="lead-phone"
            type="tel"
            placeholder="e.g. 9876543210"
            value={form.phone}
            maxLength={10}
            onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, ""))}
            className={`w-full px-4 py-3 rounded-xl bg-surface-light border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 ${
              errors.phone ? "border-danger" : "border-border"
            }`}
          />
          {errors.phone && <p className="text-danger text-xs mt-1">{errors.phone}</p>}
        </div>

        {/* Source */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Lead Source</label>
          <div className="grid grid-cols-3 gap-3">
            {SOURCES.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => handleChange("source", src)}
                className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all duration-200 cursor-pointer text-sm font-medium ${
                  form.source === src
                    ? "border-primary bg-primary/10 text-primary-light ring-2 ring-primary/30"
                    : "border-border bg-surface-light text-text-secondary hover:border-text-muted"
                }`}
              >
                <span className="text-lg">{SOURCE_ICONS[src]}</span>
                {src}
              </button>
            ))}
          </div>
          {errors.source && <p className="text-danger text-xs mt-1.5">{errors.source}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Adding...
            </span>
          ) : (
            "Add Lead"
          )}
        </button>
      </form>
    </div>
  );
}
