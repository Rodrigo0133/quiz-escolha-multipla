import { Router, type Request, type Response } from "express";
import type { ApiResponse } from "../../types/ApiResponse.js";
import type { FormType } from "../../types/Questions.js";
import { Quiz } from "./create-question.js";
import { VerificateExist } from "../../utils/Verification.js";
const router = Router()
router.get("/quiz",(req: Request,res: Response<ApiResponse<FormType>>) => {
  const id = req.params
  if (VerificateExist([id])){
    try{
      const question = Quiz.find(u => u.id === String(id))
      if(question){
        res.status(200).json({
          sucess: true,
          message: `O quizz com id ${id} foi achado!`,
          data: question
        });
      }else{
        res.status(404).json({
          sucess: false,
          message: `O quizz com id de ${id} não foi achado!`
        });
      }
    }catch{
      res.status(500).json({ sucess: false, message: "Erro ao consultar o quiz." });
    }
    
  }
})