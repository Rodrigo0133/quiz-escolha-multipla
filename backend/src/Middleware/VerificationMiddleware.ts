import type { RequestHandler } from "express";
import type z from "zod";
import type { ApiResponse } from "../types/ApiResponse.js";

export function VerificarBody(schema: z.ZodType): RequestHandler {
  return (req, res, next) => {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
      res.status(400).json({
        sucess: false,
        message: "Dados inválidos.",
      } satisfies ApiResponse<never>);
      return;
    }

    req.body = resultado.data;
    next();
  };
}
