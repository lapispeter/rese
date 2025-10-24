import Router from "express";
import ResearchController from "../controllers/researchController.js";
import ResearchersController from "../controllers/researchersController.js";

const router = Router();

router.get("/researches", ResearchController.index);
router.post("/researches", ResearchController.store);
router.put("/researches", ResearchController.update);
router.delete("/researches", ResearchController.destroy);

router.get("/researcherses", ResearchersController.index);
router.post("/researcherses", ResearchersController.store);
router.put("/researcherses", ResearchersController.update);
router.delete("/researcherses", ResearchersController.destroy);

export default router;