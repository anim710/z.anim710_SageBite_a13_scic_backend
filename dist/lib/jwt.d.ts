export type JwtPayload = {
    sub: string;
    email: string;
    name: string;
};
declare const COOKIE_NAME = "sagebite_token";
export declare function signToken(payload: JwtPayload): string;
export declare function verifyToken(token: string): JwtPayload;
export declare function cookieOptions(): {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "none" | "lax";
    maxAge: number;
    path: string;
};
export { COOKIE_NAME };
