import {describe, expect, it} from "vitest";
import * as DateUtils from "../../src/utils/DateUtils.js";


describe("DateUtils", () => {

    describe("is_date_between()", () => {
        const date_start = new Date("2026-01-01 07:45:12");
        const date_end = new Date("2026-01-07 12:34:56");

        it('should return true if the specified date is in the given range', () => {
            expect(DateUtils.is_date_between(new Date("2026-01-02 00:00:00"), date_start, date_end)).toBe(true);
            expect(DateUtils.is_date_between(new Date("2025-12-31 23:59:59"), date_start, date_end)).toBe(false);
            expect(DateUtils.is_date_between(new Date("2040-01-01 00:00:00"), date_start, date_end)).toBe(false);
        });

        it("should return false if the specified date is null", () => {
            expect(DateUtils.is_date_between(null as unknown as Date, date_start, date_end)).toBe(false);
        });

        it("should return true if the specified date is equal to the start date", () => {
            const date_colliding_start = new Date(date_start.getTime());
            expect(DateUtils.is_date_between(date_colliding_start, date_start, date_end)).toBe(true);
        });

        it("should return false if the specified date is equal to the end date", () => {
            const date_colliding_end = new Date(date_end.getTime());
            expect(DateUtils.is_date_between(date_colliding_end, date_start, date_end)).toBe(false);
        });

        it("should return true if one the date from the interval is null but the specified date is 'in half-range'", () => {
            const date_inside_range = new Date("2026-01-02 00:00:00");
            expect(DateUtils.is_date_between(date_inside_range, date_start, date_end)).toBe(true);
            expect(DateUtils.is_date_between(date_inside_range, null as unknown as Date, date_end)).toBe(true);
            expect(DateUtils.is_date_between(date_inside_range, date_start, null as unknown as Date)).toBe(true);
            expect(DateUtils.is_date_between(date_inside_range, null as unknown as Date, null as unknown as Date)).toBe(true);

            const date_before_range = new Date("1970-01-01 00:00:00");
            expect(DateUtils.is_date_between(date_before_range, date_start, date_end)).toBe(false);
            expect(DateUtils.is_date_between(date_before_range, null as unknown as Date, date_end)).toBe(true);
            expect(DateUtils.is_date_between(date_before_range, date_start, null as unknown as Date)).toBe(false);
            expect(DateUtils.is_date_between(date_before_range, null as unknown as Date, null as unknown as Date)).toBe(true);

            const date_after_range = new Date("2040-01-01 00:00:00");
            expect(DateUtils.is_date_between(date_after_range, date_start, date_end)).toBe(false);
            expect(DateUtils.is_date_between(date_after_range, null as unknown as Date, date_end)).toBe(false);
            expect(DateUtils.is_date_between(date_after_range, date_start, null as unknown as Date)).toBe(true);
            expect(DateUtils.is_date_between(date_after_range, null as unknown as Date, null as unknown as Date)).toBe(true);
        });
    });


    describe("is_date_between_strict()", () => {
        const date_start = new Date("2026-01-01 07:45:12");
        const date_end = new Date("2026-01-07 12:34:56");

        it('should return true if the specified date is in the given range', () => {
            expect(DateUtils.is_date_between_strict(new Date("2026-01-02 00:00:00"), date_start, date_end)).toBe(true);
            expect(DateUtils.is_date_between_strict(new Date("2025-12-31 23:59:59"), date_start, date_end)).toBe(false);
            expect(DateUtils.is_date_between_strict(new Date("2040-01-01 00:00:00"), date_start, date_end)).toBe(false);
        });

        it("should return false if the specified date is null", () => {
            expect(DateUtils.is_date_between_strict(null as unknown as Date, date_start, date_end)).toBe(false);
        });

        it("should return true if the specified date is equal to the start date", () => {
            const date_colliding_start = new Date(date_start.getTime());
            expect(DateUtils.is_date_between_strict(date_colliding_start, date_start, date_end)).toBe(true);
        });

        it("should return false if the specified date is equal to the end date", () => {
            const date_colliding_end = new Date(date_end.getTime());
            expect(DateUtils.is_date_between_strict(date_colliding_end, date_start, date_end)).toBe(false);
        });

        it("should always return false if one the date from the interval is null'", () => {
            const date_inside_range = new Date("2026-01-02 00:00:00");
            expect(DateUtils.is_date_between_strict(date_inside_range, date_start, date_end)).toBe(true);
            expect(DateUtils.is_date_between_strict(date_inside_range, null as unknown as Date, date_end)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_inside_range, date_start, null as unknown as Date)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_inside_range, null as unknown as Date, null as unknown as Date)).toBe(false);

            const date_before_range = new Date("1970-01-01 00:00:00");
            expect(DateUtils.is_date_between_strict(date_before_range, date_start, date_end)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_before_range, null as unknown as Date, date_end)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_before_range, date_start, null as unknown as Date)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_before_range, null as unknown as Date, null as unknown as Date)).toBe(false);

            const date_after_range = new Date("2040-01-01 00:00:00");
            expect(DateUtils.is_date_between_strict(date_after_range, date_start, date_end)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_after_range, null as unknown as Date, date_end)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_after_range, date_start, null as unknown as Date)).toBe(false);
            expect(DateUtils.is_date_between_strict(date_after_range, null as unknown as Date, null as unknown as Date)).toBe(false);
        });
    });


    describe("is_date_between_days()", () => {
        const date_start = new Date("2026-01-01 07:45:12");
        const date_end = new Date("2026-01-07 12:34:56");

        it("should return whether the specified date is in the date range or not", () => {
            const date_in_range = new Date("2026-01-02 00:00:00");
            expect(DateUtils.is_date_between_days(date_in_range, date_start, date_end)).toBe(true);
            const date_before_range = new Date("2025-12-31 23:59:59");
            expect(DateUtils.is_date_between_days(date_before_range, date_start, date_end)).toBe(false);
            const date_after_range = new Date("2026-01-08 12:34:57");
            expect(DateUtils.is_date_between_days(date_after_range, date_start, date_end)).toBe(false);
        });

        it("should return true if the specified date is on the same day than the range start or range end", () => {
            const date_start_same_day = new Date("2026-01-01 00:00:00");
            expect(DateUtils.is_date_between_days(date_start_same_day, date_start, date_end)).toBe(true);
            const date_end_same_day = new Date("2026-01-07 23:59:59");
            expect(DateUtils.is_date_between_days(date_end_same_day, date_start, date_end)).toBe(true);
        });
    });


    describe("french_datestring_to_date()", () => {
        const expected = new Date("2026-01-01 00:00:00").getTime();

        it("should return an equivalent Date object if the string is in the proper format", () => {
            expect(DateUtils.french_datestring_to_date("01-01-2026")!.getTime()).toBe(expected);
            expect(DateUtils.french_datestring_to_date("01-01-26")!.getTime()).toBe(expected);
            expect(DateUtils.french_datestring_to_date("01/01/2026")!.getTime()).toBe(expected);
            expect(DateUtils.french_datestring_to_date("01/01/26")!.getTime()).toBe(expected);
            expect(DateUtils.french_datestring_to_date("2026-01-01")).toBe(null);
            expect(DateUtils.french_datestring_to_date("2026/01/01")).toBe(null);
            expect(DateUtils.french_datestring_to_date("2026-01-01 00:00:00")).toBe(null);
            expect(DateUtils.french_datestring_to_date("")).toBe(null);
            expect(DateUtils.french_datestring_to_date(null as unknown as string)).toBe(null);
        });
    });


    describe("get_range_month()", () => {
        const date_start = new Date("2026-01-01 00:00:00");
        const date_end = new Date("2026-02-01 00:00:00");

        it("should return an array containing the beginning of the month from the specified date, and the beginning of next month", () => {
            const expected = [date_start.getTime(), date_end.getTime()];
            expect(DateUtils.get_range_month(new Date("2026-01-15")).map(e => e.getTime())).toEqual(expected);
            expect(DateUtils.get_range_month(new Date("2026-02-15")).map(e => e.getTime())).not.toEqual(expected);
            expect(DateUtils.get_range_month(new Date("2026-01-01 00:00:00")).map(e => e.getTime())).toEqual(expected);
            expect(DateUtils.get_range_month(new Date("2077-07-07")).map(e => e.getTime())).not.toEqual(expected);
        });

        it("should return an array containing the beginning of the current month, and the beginning of next month, if no parameter specified", () => {
            const date_now = new Date();
            const expected_now = [
                new Date(date_now.getFullYear(), date_now.getMonth(), 1).getTime(),
                new Date(date_now.getFullYear(), date_now.getMonth() + 1, 1).getTime()
            ];
            expect(DateUtils.get_range_month().map(e => e.getTime())).toEqual(expected_now);
        });
    });


    describe("get_range_week()", () => {
        const date_start = new Date("2026-01-05 00:00:00");
        const date_end = new Date("2026-01-12 00:00:00");

        it("should return an array containing the beginning of the week from the specified date, and the beginning of next week", () => {
            const expected = [date_start.getTime(), date_end.getTime()];
            expect(DateUtils.get_range_week(new Date("2026-01-10")).map(e => e.getTime())).toEqual(expected);
            expect(DateUtils.get_range_week(new Date("2026-01-04")).map(e => e.getTime())).not.toEqual(expected);
            expect(DateUtils.get_range_week(new Date("2026-01-10 00:00:00")).map(e => e.getTime())).toEqual(expected);
            expect(DateUtils.get_range_week(new Date("2077-07-07")).map(e => e.getTime())).not.toEqual(expected);
        });
    });


    describe("is_datestring()", () => {
        it("should return true if the date is in a correct format & does exist", () => {
            expect(DateUtils.is_datestring("2025-01-01")).toBe(true); // No timezone, no time
            expect(DateUtils.is_datestring("2025-01-01 12:34:56")).toBe(true); // No timezone, with time
            expect(DateUtils.is_datestring("2025-01-01T12:34:56Z")).toBe(true); // Empty timezone
            expect(DateUtils.is_datestring("2025-01-01T12:34:56+00:00")).toBe(true); // Neutral timezone
            expect(DateUtils.is_datestring("2025-01-01T12:34:56-05:00")).toBe(true); // Negative timezone
            expect(DateUtils.is_datestring("2025-01-01T12:34:56+02:00")).toBe(true); // Positive timezone
            expect(DateUtils.is_datestring("2025-01-01T12:34:56.123Z")).toBe(true); // with millis
        });

        it("should return false if the string is in an incorrect format", () => {
            expect(DateUtils.is_datestring("01-01-2025")).toBe(false); // Reversed
            expect(DateUtils.is_datestring("2025-01-01 99:00:00")).toBe(false); // invalid hours
            expect(DateUtils.is_datestring("2025-01-01 00:99:00")).toBe(false); // invalid minutes
            expect(DateUtils.is_datestring("2025-01-01 00:00:99")).toBe(false); // invalid seconds
            expect(DateUtils.is_datestring("25-01-01 12:34:56")).toBe(false); // invalid year
            expect(DateUtils.is_datestring("2025-19-01 12:34:56")).toBe(false); // invalid month
            expect(DateUtils.is_datestring("2025-01-45 12:34:56")).toBe(false); // invalid day
        });

        it("should return false if the string is null or empty", () => {
            expect(DateUtils.is_datestring("")).toBe(false);
            expect(DateUtils.is_datestring(null as unknown as string)).toBe(false);
            expect(DateUtils.is_datestring(undefined as unknown as string)).toBe(false);
        });
    });
});