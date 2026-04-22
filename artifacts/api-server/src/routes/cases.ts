import { Router, type IRouter } from "express";
import { db, casesTable, insertCaseSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/cases - List all cases
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const cases = await db.select().from(casesTable);
    res.json(cases);
  })
);

// GET /api/cases/:slug - Get single case by slug
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const cases = await db
      .select()
      .from(casesTable)
      .where(eq(casesTable.slug, slug));
    
    if (cases.length === 0) {
      return notFoundResponse(res, "Case not found");
    }
    
    res.json(cases[0]);
  })
);

// POST /api/cases - Create new case
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertCaseSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newCase = await db
      .insert(casesTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newCase[0]);
  })
);

// PUT /api/cases/:id - Update case
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertCaseSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(casesTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(casesTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Case not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/cases/:id - Delete case
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(casesTable)
      .where(eq(casesTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Case not found");
    }
    
    res.status(204).send();
  })
);

export default router;
