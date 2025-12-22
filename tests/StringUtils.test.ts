import {describe, expect, it} from "vitest";
import * as StringUtils from "../src/StringUtils.js";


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
            expect(() => StringUtils.capitalize(null)).toThrowError(/should be of type/);
            expect(() => StringUtils.capitalize(undefined)).toThrowError(/should be of type/);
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

        it('should throw if the parameter is not a string', () => {
            expect(() => StringUtils.is_empty(3 as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.is_empty(NaN as any)).toThrowError(/should be of type/);
            expect(() => StringUtils.is_empty({} as any)).toThrowError(/should be of type/);
        });
    });

});