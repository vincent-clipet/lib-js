import {describe, expect, it} from "vitest";
import {greet} from "../src/DateUtils.js";

describe("DateUtils", () => {

    describe("greet()", () => {
        it("should greet the user passed as parameter", () => {
            expect(greet("Example")).toBe("Hello, Example!");
        });
        it("should fail if param is not a string", () => {
            expect(() => greet(null as any)).toThrow("name must be a string");
        });
    });

});