import { Router, type IRouter } from "express";
import { db, capabilitiesTable, insertCapabilitySchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, handleError, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/capabilities - List all capabilities
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const capabilities = await db.select().from(capabilitiesTable);
    res.json(capabilities);
  })
);

// GET /api/capabilities/:slug - Get single capability by slug
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const capabilities = await db
      .select()
      .from(capabilitiesTable)
      .where(eq(capabilitiesTable.slug, slug));
    
    if (capabilities.length === 0) {
      return notFoundResponse(res, "Capability not found");
    }
    
    res.json(capabilities[0]);
  })
);

// POST /api/capabilities - Create new capability
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertCapabilitySchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newCapability = await db
      .insert(capabilitiesTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newCapability[0]);
  })
);

// PUT /api/capabilities/:id - Update capability
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertCapabilitySchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(capabilitiesTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(capabilitiesTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Capability not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/capabilities/:id - Delete capability
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(capabilitiesTable)
      .where(eq(capabilitiesTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Capability not found");
    }
    
    res.status(204).send();
  })
);

export default router;
