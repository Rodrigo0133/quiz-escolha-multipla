import { Router, type Request, type Response } from "express";
import { VerificarBody } from "../../Middleware/VerificationMiddleware.js";
import { form, type FormType } from "../../types/Questions.js";
import type { ApiResponse } from "../../types/ApiResponse.js";
const router = Router();
const Quiz : FormType[] = []
router.post("/newquestion", VerificarBody(form),(req: Request,res :Response<ApiResponse<FormType>>) => {
  const { id, questions }: FormType = req.body;
  const quiz = { id, questions }
  if(questions.length != 4){
    const resposta: ApiResponse<never> = {
      sucess: false,
      message: "O quizz só pode ter 4 perguntas!"
    }
    res.status(400).json(resposta);
    return;
  }
  try{
  Quiz.push(quiz);
  const resposta: ApiResponse<FormType> = {
    sucess: true,
    message: "Quiz Criado!",
    data: quiz
  }
  res.status(201).json(resposta);
  }catch(err){
    console.log(err)
    const resposta: ApiResponse<never> = {
      sucess: false,
      message: "Algo aconteceu ao server para adicionar",
    }
    res.status(500).json(resposta);
  }
});

export default router;
