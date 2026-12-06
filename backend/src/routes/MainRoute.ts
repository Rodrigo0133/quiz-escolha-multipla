import { Router } from "express";
import helloRouter from "./helloRoute.js";
import questionsRouter from "./routes-questions/create-question.js";

const router = Router();
router.use(helloRouter);
router.use(questionsRouter);

export default router;
