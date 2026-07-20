export declare function registerUser(input: {
    name: string;
    email: string;
    password: string;
}): Promise<{
    user: {
        id: string;
        name: string;
        email: string;
        avatar: string | undefined;
    };
    token: string;
}>;
export declare function loginUser(input: {
    email: string;
    password: string;
}): Promise<{
    user: {
        id: string;
        name: string;
        email: string;
        avatar: string | undefined;
    };
    token: string;
}>;
export declare function findOrCreateGoogleUser(input: {
    email: string;
    name: string;
    googleId: string;
    avatar?: string;
}): Promise<{
    user: {
        id: string;
        name: string;
        email: string;
        avatar: string | undefined;
    };
    token: string;
}>;
export declare function getUserById(id: string): Promise<{
    id: string;
    name: string;
    email: string;
    avatar: string | undefined;
}>;
