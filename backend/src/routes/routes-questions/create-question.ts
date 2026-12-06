import { Router, type Request, type Response } from "express";
import { VerificarBody } from "../../Middleware/VerificationMiddleware.js";
import { form, type FormType } from "../../types/Questions.js";
import type { ApiResponse } from "../../types/ApiResponse.js";
const router = Router();
export const Quiz : FormType[] = []
router.post("/newquestion", VerificarBody(form),(req: Request,res :Response<ApiResponse<FormType>>) => {
  const { id, questions }: FormType = req.body;
  const quiz = { id, questions }
  if(questions.length != 4){
    res.status(400).json({
      sucess: false,
      message: "O quizz só pode ter 4 perguntas!"
    });
    return;
  }
  try {
    Quiz.push(quiz);
    res.status(201).json({
      sucess: true,
      message: "Quiz Criado!",
      data: quiz
    });
  }catch(err){
    console.log(err)
    res.status(500).json({
      sucess: false,
      message: "Algo aconteceu ao server para adicionar",
    });
  }
});

export default router;
