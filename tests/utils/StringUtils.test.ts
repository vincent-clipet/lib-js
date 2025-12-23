import {describe, expect, it} from "vitest";
import * as StringUtils from "../../src/utils/StringUtils.js";


describe("StringUtils", () => {

    describe("capitalize()", () => {
        it('should return the capitalized version of the given string', () => {
            expect(StringUtils.capitalize("paris")).toBe("Paris");
            expect(StringUtils.capitalize("59 nord")).toBe("59 nord");
            expect(StringUtils.capitalize("Already capitalized")).toBe("Already capitalized");
            expect(StringUtils.capitalize("")).toBe("");
            expect(StringUtils.capitalize("a")).toBe("A");
            expect(StringUtils.capitalize(" a")).toBe(" a");
            expect(StringUtils.capitalize(String("b"))).toBe("B");
        });

        it('should throw if the parameter is not a string', () => {
            expect(() => StringUtils.capitalize(3 as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.capitalize(null as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.capitalize(undefined as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.capitalize(({} as any).does_not_exist)).toThrowError(/should be of type/);
        });
    });

    describe("is_empty()", () => {
        it('should return true if the string is empty, null or undefined', () => {
            expect(StringUtils.is_empty("")).toBe(true);
            expect(StringUtils.is_empty(null)).toBe(true);
            expect(StringUtils.is_empty(undefined)).toBe(true);
            expect(StringUtils.is_empty(({} as any).does_not_exist)).toBe(true);
            expect(StringUtils.is_empty("abc")).toBe(false);
            expect(StringUtils.is_empty(" ")).toBe(false); // non-printable character
        });

        it('should throw if the parameter has unsupported type', () => {
            expect(() => StringUtils.is_empty(3 as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.is_empty(NaN as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.is_empty({} as any)).toThrowError(/should be of type/);
        });
    });

    describe("is_number()", () => {
        it('should return true if the string represents a valid number', () => {
            expect(StringUtils.is_number("0.0")).toBe(true);
            expect(StringUtils.is_number("-0.0")).toBe(true);
            expect(StringUtils.is_number("0")).toBe(true);
            expect(StringUtils.is_number("1")).toBe(true);
            expect(StringUtils.is_number("0xffa5b7")).toBe(true);
            expect(StringUtils.is_number("0b10010011")).toBe(true);
            expect(StringUtils.is_number("123456789")).toBe(true);
            expect(StringUtils.is_number("1e9")).toBe(true);
        });

        it('should return false if the string does not represent a valid number, or is null | undefined', () => {
            expect(StringUtils.is_number("")).toBe(false);
            expect(StringUtils.is_number("abc")).toBe(false);
            expect(StringUtils.is_number(null)).toBe(false);
            expect(StringUtils.is_number(undefined)).toBe(false);
            expect(StringUtils.is_number(({} as any).does_not_exist)).toBe(false);
        });

        it('should throw if the parameter has unsupported type', () => {
            expect(() => StringUtils.is_number(NaN as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.is_number({} as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.is_number(3 as any)).toThrowError(/should be of type/);
        });
    });

    describe("includes_caseless", () => {
        it('should return true if the text contains the search, both case-insensitive', () => {
            // Empty text or search
            expect(StringUtils.includes_caseless("", "empty_text")).toBe(false);
            expect(StringUtils.includes_caseless("empty_search", "")).toBe(true);
            expect(StringUtils.includes_caseless("", "")).toBe(true);
            // Regular search
            expect(StringUtils.includes_caseless("ABC", "ab")).toBe(true);
            expect(StringUtils.includes_caseless("abc", "AB")).toBe(true);
            expect(StringUtils.includes_caseless("abc", "d")).toBe(false);
            expect(StringUtils.includes_caseless("abc", "abcd")).toBe(false);
            // search has a space
            expect(StringUtils.includes_caseless("abc def", "c d")).toBe(true);
            expect(StringUtils.includes_caseless("abc def", "C d")).toBe(true);
            // text = search
            expect(StringUtils.includes_caseless("identical", "identical")).toBe(true);
            // Accents
            expect(StringUtils.includes_caseless("STOPPÉ", "ppé")).toBe(true);
            expect(StringUtils.includes_caseless("stoppé", "PPÉ")).toBe(true);
            expect(StringUtils.includes_caseless("arrêt", "RÊT")).toBe(true);
            expect(StringUtils.includes_caseless("ARRÊT", "rêt")).toBe(true);
            expect(StringUtils.includes_caseless("İstanbul", "i")).toBe(true);
            expect(StringUtils.includes_caseless("straße", "STRASSE")).toBe(false);
            expect(StringUtils.includes_caseless("STRASSE", "straße")).toBe(false);
            // Characters that are visually identical, but are technically different
            expect(StringUtils.includes_caseless("é", "e\u0301")).toBe(false);
            expect(StringUtils.includes_caseless("hello\u00A0world", " world")).toBe(false);
            // Breaking space
            expect(StringUtils.includes_caseless("hello\nworld", "WORLD")).toBe(true);
            expect(StringUtils.includes_caseless("hello\tworld", " world")).toBe(false);
        });

        it('should throw if one of the parameters has unsupported type', () => {
            expect(() => StringUtils.includes_caseless("", null as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless("", undefined as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless("", NaN as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless("", {} as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless("", 3 as any)).toThrowError(/should be of type/);

            expect(() => StringUtils.includes_caseless(null as any, "")).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless(undefined as any, "")).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless(NaN as any, "")).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless({} as any, "")).toThrowError(/should be of type/);
            expect(() => StringUtils.includes_caseless(3 as any, "")).toThrowError(/should be of type/);
        });
    });

    describe("reverse()", () => {
        it('should return the reversed string', () => {
            expect(StringUtils.reverse("abc")).toBe("cba");
            expect(StringUtils.reverse("cba")).toBe("abc");
            expect(StringUtils.reverse("de f")).toBe("f ed");
            expect(StringUtils.reverse("1")).toBe("1");
            expect(StringUtils.reverse("")).toBe("");
            expect(StringUtils.reverse("a\nb")).toBe("b\na");
            expect(StringUtils.reverse("  ..::")).toBe("::..  ");
            expect(StringUtils.reverse("ab 𝌆 c")).toBe("c 𝌆 ba");

            expect(StringUtils.reverse("mañana")).not.toBe("anañam"); // Will not work, see https://stackoverflow.com/a/16776621
        });

        it('should throw if the parameter has unsupported type', () => {
            expect(() => StringUtils.reverse(null as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.reverse(undefined as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.reverse(NaN as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.reverse({} as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.reverse(3 as any)).toThrowError(/should be of type/);
        });
    });

});