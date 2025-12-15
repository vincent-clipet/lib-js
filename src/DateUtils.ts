export function greet(name: string): string {
    if (typeof name !== "string") {
        throw new TypeError("name must be a string");
    }
    return `Hello, ${name}!`;
}