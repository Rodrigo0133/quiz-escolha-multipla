import express, { type Express } from "express";
import router from "./routes/MainRoute.js"
import cors from "cors"
const CorsOptions = {
  origin: "http://localhost:5173",
  optionsSucessStatus: 200
}
export function InicializarServer(app: Express){
  app.use(express.json())
  app.use(cors(CorsOptions))
  app.use("/api", router)
}
