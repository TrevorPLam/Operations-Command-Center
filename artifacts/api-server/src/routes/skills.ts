import { Router, type IRouter } from "express";
import { db, skillsTable, insertSkillSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/skills - List all skills
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const skills = await db.select().from(skillsTable);
    res.json(skills);
  })
);

// GET /api/skills/:id - Get single skill by id (skills uses id, not slug)
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const skills = await db
      .select()
      .from(skillsTable)
      .where(eq(skillsTable.id, id));
    
    if (skills.length === 0) {
      return notFoundResponse(res, "Skill not found");
    }
    
    res.json(skills[0]);
  })
);

// POST /api/skills - Create new skill
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertSkillSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newSkill = await db
      .insert(skillsTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newSkill[0]);
  })
);

// PUT /api/skills/:id - Update skill
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertSkillSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(skillsTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(skillsTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Skill not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/skills/:id - Delete skill
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(skillsTable)
      .where(eq(skillsTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Skill not found");
    }
    
    res.status(204).send();
  })
);

export default router;
