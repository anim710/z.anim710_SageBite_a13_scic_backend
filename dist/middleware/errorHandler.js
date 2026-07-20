export class AppError extends Error {
    status;
    constructor(message, status = 400) {
        super(message);
        this.status = status;
    }
}
export function errorHandler(err, _req, res, _next) {
    if (res.headersSent) {
        console.error("Error after headers sent:", err);
        return;
    }
    if (err instanceof AppError) {
        return res.status(err.status).json({ error: err.message });
    }
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
}
