import { Router, type IRouter } from "express";
import { db, learningLogsTable, insertLearningLogSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/learning-logs - List all learning logs
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const learningLogs = await db.select().from(learningLogsTable);
    res.json(learningLogs);
  })
);

// GET /api/learning-logs/:slug - Get single learning log by slug
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const learningLogs = await db
      .select()
      .from(learningLogsTable)
      .where(eq(learningLogsTable.slug, slug));
    
    if (learningLogs.length === 0) {
      return notFoundResponse(res, "Learning log not found");
    }
    
    res.json(learningLogs[0]);
  })
);

// POST /api/learning-logs - Create new learning log
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertLearningLogSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newLearningLog = await db
      .insert(learningLogsTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newLearningLog[0]);
  })
);

// PUT /api/learning-logs/:id - Update learning log
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertLearningLogSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(learningLogsTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(learningLogsTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Learning log not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/learning-logs/:id - Delete learning log
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(learningLogsTable)
      .where(eq(learningLogsTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Learning log not found");
    }
    
    res.status(204).send();
  })
);

export default router;
