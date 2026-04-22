import { Router, type IRouter } from "express";
import { db, playbooksTable, insertPlaybookSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/playbooks - List all playbooks
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const playbooks = await db.select().from(playbooksTable);
    res.json(playbooks);
  })
);

// GET /api/playbooks/:slug - Get single playbook by slug
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const playbooks = await db
      .select()
      .from(playbooksTable)
      .where(eq(playbooksTable.slug, slug));
    
    if (playbooks.length === 0) {
      return notFoundResponse(res, "Playbook not found");
    }
    
    res.json(playbooks[0]);
  })
);

// POST /api/playbooks - Create new playbook
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertPlaybookSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newPlaybook = await db
      .insert(playbooksTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newPlaybook[0]);
  })
);

// PUT /api/playbooks/:id - Update playbook
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertPlaybookSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(playbooksTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(playbooksTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Playbook not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/playbooks/:id - Delete playbook
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(playbooksTable)
      .where(eq(playbooksTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Playbook not found");
    }
    
    res.status(204).send();
  })
);

export default router;
