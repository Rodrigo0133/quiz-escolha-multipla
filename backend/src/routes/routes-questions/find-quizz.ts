import { Router, type Request, type Response } from "express";
import type { ApiResponse } from "../../types/ApiResponse.js";
import type { FormType } from "../../types/Questions.js";
const router = Router()
router.get("/quiz",(req: Request,res: Response<ApiResponse<FormType | never>>) => {
  
})