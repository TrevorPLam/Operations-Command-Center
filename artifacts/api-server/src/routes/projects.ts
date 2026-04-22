import { Router, type IRouter } from "express";
import { db, projectsTable, insertProjectSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { asyncHandler, notFoundResponse, validationErrorResponse } from "../lib/error-handler";

const router: IRouter = Router();

// GET /api/projects - List all projects
router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const projects = await db.select().from(projectsTable);
    res.json(projects);
  })
);

// GET /api/projects/:slug - Get single project by slug
router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const projects = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.slug, slug));
    
    if (projects.length === 0) {
      return notFoundResponse(res, "Project not found");
    }
    
    res.json(projects[0]);
  })
);

// POST /api/projects - Create new project
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const validationResult = insertProjectSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const newProject = await db
      .insert(projectsTable)
      .values(validationResult.data)
      .returning();
    
    res.status(201).json(newProject[0]);
  })
);

// PUT /api/projects/:id - Update project
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const validationResult = insertProjectSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return validationErrorResponse(res, validationResult.error.errors);
    }
    
    const updated = await db
      .update(projectsTable)
      .set({ ...validationResult.data, updated_at: new Date() })
      .where(eq(projectsTable.id, id))
      .returning();
    
    if (updated.length === 0) {
      return notFoundResponse(res, "Project not found");
    }
    
    res.json(updated[0]);
  })
);

// DELETE /api/projects/:id - Delete project
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deleted = await db
      .delete(projectsTable)
      .where(eq(projectsTable.id, id))
      .returning();
    
    if (deleted.length === 0) {
      return notFoundResponse(res, "Project not found");
    }
    
    res.status(204).send();
  })
);

export default router;
