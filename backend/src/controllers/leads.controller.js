// ── Lead Controller ───────────────────────────────────────────────
import prisma from "../models/prisma.js";

/**
 * POST /api/leads
 * Create a new lead.
 */
export async function createLead(req, res) {
  try {
    const { name, phone, source } = req.body;

    const lead = await prisma.lead.create({
      data: { name, phone, source },
    });

    return res.status(201).json({ success: true, data: lead });
  } catch (error) {
    console.error("Error creating lead:", error);
    return res.status(500).json({ success: false, message: "Failed to create lead." });
  }
}

/**
 * GET /api/leads
 * Fetch all leads with optional search & filter.
 * Query params: ?search=xxx&status=Interested&source=Call
 */
export async function getAllLeads(req, res) {
  try {
    const { search, status, source } = req.query;

    const where = {};

    // Search by name or phone
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
      ];
    }

    // Filter by status
    if (status) {
      where.status = status;
    }

    // Filter by source
    if (source) {
      where.source = source;
    }

    const leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json({ success: true, data: leads });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch leads." });
  }
}

/**
 * PATCH /api/leads/:id/status
 * Update the status of a lead.
 */
export async function updateLeadStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const lead = await prisma.lead.update({
      where: { id },
      data: { status },
    });

    return res.status(200).json({ success: true, data: lead });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ success: false, message: "Lead not found." });
    }
    console.error("Error updating lead status:", error);
    return res.status(500).json({ success: false, message: "Failed to update lead status." });
  }
}

/**
 * DELETE /api/leads/:id
 * Delete a lead by ID.
 */
export async function deleteLead(req, res) {
  try {
    const { id } = req.params;

    await prisma.lead.delete({ where: { id } });

    return res.status(200).json({ success: true, message: "Lead deleted successfully." });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ success: false, message: "Lead not found." });
    }
    console.error("Error deleting lead:", error);
    return res.status(500).json({ success: false, message: "Failed to delete lead." });
  }
}

/**
 * GET /api/leads/stats
 * Dashboard statistics.
 */
export async function getLeadStats(req, res) {
  try {
    const [total, interested, notInterested, converted, newLeads] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "Interested" } }),
      prisma.lead.count({ where: { status: "NotInterested" } }),
      prisma.lead.count({ where: { status: "Converted" } }),
      prisma.lead.count({ where: { status: "New" } }),
    ]);

    return res.status(200).json({
      success: true,
      data: { total, interested, notInterested, converted, new: newLeads },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch stats." });
  }
}
