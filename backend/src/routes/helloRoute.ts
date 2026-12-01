import { Router, type Request, type Response } from "express";
const router = Router()
export default router
router.get("/",(req:Request,res: Response) => {
  res.send("Hello!")
})