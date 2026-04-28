// ── Validation Middleware ──────────────────────────────────────────

const VALID_SOURCES = ["Call", "WhatsApp", "Field"];
const VALID_STATUSES = ["New", "Interested", "NotInterested", "Converted"];

/**
 * Validates the request body when creating a new lead.
 */
export function validateCreateLead(req, res, next) {
  const { name, phone, source } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    errors.push("Name is required and must be a non-empty string.");
  }

  if (!phone || typeof phone !== "string" || phone.trim().length === 0) {
    errors.push("Phone is required and must be a non-empty string.");
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(phone.trim())) {
    errors.push("Phone must be a valid phone number (7-15 digits).");
  }

  if (!source || !VALID_SOURCES.includes(source)) {
    errors.push(`Source must be one of: ${VALID_SOURCES.join(", ")}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // Trim whitespace
  req.body.name = name.trim();
  req.body.phone = phone.trim();

  next();
}

/**
 * Validates the request body when updating lead status.
 */
export function validateUpdateStatus(req, res, next) {
  const { status } = req.body;
  const errors = [];

  if (!status || !VALID_STATUSES.includes(status)) {
    errors.push(`Status must be one of: ${VALID_STATUSES.join(", ")}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
}
