import type { NextFunction, Request, Response } from "express";
import { type JwtPayload } from "../lib/jwt.js";
export type AuthedRequest = Request & {
    user?: JwtPayload;
};
export declare function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void | Response<any, Record<string, any>>;
export declare function optionalAuth(req: AuthedRequest, _res: Response, next: NextFunction): void;
