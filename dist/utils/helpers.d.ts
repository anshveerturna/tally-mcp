/**
 * Build a standard MCP tool result
 */
export declare function result(data: object): {
    content: {
        type: "text";
        text: string;
    }[];
};
/**
 * Handle errors uniformly across all tools
 */
export declare function handleError(err: unknown): {
    content: {
        type: "text";
        text: string;
    }[];
};
//# sourceMappingURL=helpers.d.ts.map