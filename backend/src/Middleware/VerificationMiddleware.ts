import type { RequestHandler } from "express";
import type z from "zod";
import type { ApiResponse } from "../types/ApiResponse.js";

export function VerificarBody(schema: z.ZodObject): RequestHandler {
  return (req, res, next) => {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
      const response: ApiResponse<never> = {
        sucess: false,
        message: "Dados inválidos.",
      };

      res.status(400).json(response);
      return;
    }

    req.body = resultado.data;
    next();
  };
}
