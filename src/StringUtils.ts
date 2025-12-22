/**
 * Capitalizes the first character in the given string
 * @param str String to capitalize
 * @return {string} Capitalized string
 * @throws {TypeError} Throws if given parameter has an unsupported type
 */
export function capitalize(str: string): string {
    if (typeof str !== "string") {
        throw new TypeError(`"str" should be of type "string". Received type: "${typeof str}"`);
    }

    return str[0] === undefined ?
        str :
        str[0].toUpperCase() + str.slice(1);
}


/**
 * Returns if the given string is empty or not
 * @param str String to check
 * @return {boolean} true if string is empty | null | undefined
 * @throws {TypeError} Throws if given parameter has an unsupported type
 */
export function is_empty(str: string | null | undefined): boolean {
    if (typeof str !== "string" && str !== null && str !== undefined) {
        throw new TypeError(`"str" should be of type "string | null | undefined". Received type: "${typeof str}"`);
    }

    if (str === null || str === undefined) {
        return true;
    }

    return str.length === 0;
}