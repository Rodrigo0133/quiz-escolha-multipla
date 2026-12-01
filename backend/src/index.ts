import express from "express";
import "dotenv/config"
import { InicializarServer } from "./server.js";
import { AllErrors } from "./types/Error-type.js";
const app = express()
InicializarServer(app)
try{
if(!process.env.PORT) throw new AllErrors("the API port is missing","NOT_FOUND")
app.listen(Number(process.env.PORT), () => {
  
  console.log(`Server is running in http://localhost:${process.env.PORT}`)
})
} catch(error){
  if(error instanceof AllErrors){
    console.log(`${error.message} | ${error.code}`)
  }else{
    console.log(`Unknown error : ${error}`)
  }
}
