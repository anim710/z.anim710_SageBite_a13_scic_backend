import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";
type Targets = "body" | "query" | "params";
export declare function validate(schema: ZodSchema, target?: Targets): (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
export {};
