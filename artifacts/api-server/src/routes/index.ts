import { Router, type IRouter } from "express";
import healthRouter from "./health";
import capabilitiesRouter from "./capabilities";
import casesRouter from "./cases";
import learningLogsRouter from "./learning-logs";
import projectsRouter from "./projects";
import playbooksRouter from "./playbooks";
import templatesRouter from "./templates";
import skillsRouter from "./skills";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/capabilities", capabilitiesRouter);
router.use("/cases", casesRouter);
router.use("/learning-logs", learningLogsRouter);
router.use("/projects", projectsRouter);
router.use("/playbooks", playbooksRouter);
router.use("/templates", templatesRouter);
router.use("/skills", skillsRouter);

export default router;
