import type { NextFunction, Request, Response } from "express";
export declare class AppError extends Error {
    status: number;
    constructor(message: string, status?: number);
}
export declare function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): Response<any, Record<string, any>> | undefined;
