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


/**
 * Returns true if the given string is a valid number that could be used in Number(str)
 * @param str String to check
 * @return {boolean} true if string represents a valid number that could be used in Number(str)
 * @throws {TypeError} Throws if given parameter has an unsupported type
 */
export function is_number(str: string | null | undefined): boolean {
    if (typeof str !== "string" && str !== null && str !== undefined) {
        throw new TypeError(`"str" should be of type "string | null | undefined". Received type: "${typeof str}"`);
    }

    if (str === null || str === undefined) {
        return false;
    }

    if (str.trim() === "") {
        return false;
    }

    return !isNaN(Number(str));
}


/**
 * Returns true if 'text' includes 'search', but case-insensitive (unlike JavaScript default 'String.includes'
 * @param text Text where to search
 * @param search Search term
 * @return {boolean} true if 'text' contains 'search'
 * @throws {TypeError} Throws if given parameter has an unsupported type
 */
export function includes_caseless(text: string, search: string): boolean {
    if (typeof text !== "string") {
        throw new TypeError(`"text" should be of type "string". Received type: "${typeof text}"`);
    } else if (typeof search !== "string") {
        throw new TypeError(`"search" should be of type "string". Received type: "${typeof search}"`);
    }

    const text_lower = text.toLowerCase();
    const search_lower = search.toLowerCase();

    return text_lower.includes(search_lower);
}


/**
 * Returns a reversed copy of a string
 * @param str
 */
export function reverse(str: string): string {
    if (typeof str !== "string") {
        throw new TypeError(`"str" should be of type "string". Received type: "${typeof str}"`);
    }

    return [...str].reverse().join("");
}
