import { Router, type IRouter } from "express";
import { db, templatesTable, insertTemplateSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/templates - List all templates
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const templates = await db.select().from(templatesTable);
    res.json(templates);
  })
);

// GET /api/templates/:slug - Get single template by slug
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const templates = await db
      .select()
      .from(templatesTable)
      .where(eq(templatesTable.slug, slug));
    
    if (templates.length === 0) {
      return notFoundResponse(res, "Template not found");
    }
    
    res.json(templates[0]);
  })
);

// POST /api/templates - Create new template
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertTemplateSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newTemplate = await db
      .insert(templatesTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newTemplate[0]);
  })
);

// PUT /api/templates/:id - Update template
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertTemplateSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(templatesTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(templatesTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Template not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/templates/:id - Delete template
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(templatesTable)
      .where(eq(templatesTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Template not found");
    }
    
    res.status(204).send();
  })
);

export default router;
