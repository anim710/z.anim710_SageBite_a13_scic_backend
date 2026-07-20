export declare function listFavoriteIds(userId: string): Promise<{
    ids: string[];
}>;
export declare function addFavorite(userId: string, recipeId: string): Promise<{
    ids: string[];
}>;
export declare function removeFavorite(userId: string, recipeId: string): Promise<{
    ids: string[];
}>;
