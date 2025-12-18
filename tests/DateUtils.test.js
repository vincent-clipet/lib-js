"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var vitest_1 = require("vitest");
var DateUtils = require("../src/DateUtils.js");
(0, vitest_1.describe)("DateUtils", function () {
    (0, vitest_1.describe)("is_date_between()", function () {
        var date_start = new Date("2026-01-01 07:45:12");
        var date_end = new Date("2026-01-07 12:34:56");
        (0, vitest_1.it)('should return true if the specified date is in the given range', function () {
            (0, vitest_1.expect)(DateUtils.is_date_between(new Date("2026-01-02 00:00:00"), date_start, date_end)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between(new Date("2025-12-31 23:59:59"), date_start, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between(new Date("2040-01-01 00:00:00"), date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should return false if the specified date is null", function () {
            (0, vitest_1.expect)(DateUtils.is_date_between(null, date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should return true if the specified date is equal to the start date", function () {
            var date_colliding_start = new Date(date_start.getTime());
            (0, vitest_1.expect)(DateUtils.is_date_between(date_colliding_start, date_start, date_end)).toBe(true);
        });
        (0, vitest_1.it)("should return false if the specified date is equal to the end date", function () {
            var date_colliding_end = new Date(date_end.getTime());
            (0, vitest_1.expect)(DateUtils.is_date_between(date_colliding_end, date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should return true if one the date from the interval is null but the specified date is 'in half-range'", function () {
            var date_inside_range = new Date("2026-01-02 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between(date_inside_range, date_start, date_end)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_inside_range, null, date_end)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_inside_range, date_start, null)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_inside_range, null, null)).toBe(true);
            var date_before_range = new Date("1970-01-01 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between(date_before_range, date_start, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_before_range, null, date_end)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_before_range, date_start, null)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_before_range, null, null)).toBe(true);
            var date_after_range = new Date("2040-01-01 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between(date_after_range, date_start, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_after_range, null, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_after_range, date_start, null)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between(date_after_range, null, null)).toBe(true);
        });
    });
    (0, vitest_1.describe)("is_date_between_strict()", function () {
        var date_start = new Date("2026-01-01 07:45:12");
        var date_end = new Date("2026-01-07 12:34:56");
        (0, vitest_1.it)('should return true if the specified date is in the given range', function () {
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(new Date("2026-01-02 00:00:00"), date_start, date_end)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(new Date("2025-12-31 23:59:59"), date_start, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(new Date("2040-01-01 00:00:00"), date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should return false if the specified date is null", function () {
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(null, date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should return true if the specified date is equal to the start date", function () {
            var date_colliding_start = new Date(date_start.getTime());
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_colliding_start, date_start, date_end)).toBe(true);
        });
        (0, vitest_1.it)("should return false if the specified date is equal to the end date", function () {
            var date_colliding_end = new Date(date_end.getTime());
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_colliding_end, date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should always return false if one the date from the interval is null'", function () {
            var date_inside_range = new Date("2026-01-02 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_inside_range, date_start, date_end)).toBe(true);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_inside_range, null, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_inside_range, date_start, null)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_inside_range, null, null)).toBe(false);
            var date_before_range = new Date("1970-01-01 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_before_range, date_start, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_before_range, null, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_before_range, date_start, null)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_before_range, null, null)).toBe(false);
            var date_after_range = new Date("2040-01-01 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_after_range, date_start, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_after_range, null, date_end)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_after_range, date_start, null)).toBe(false);
            (0, vitest_1.expect)(DateUtils.is_date_between_strict(date_after_range, null, null)).toBe(false);
        });
    });
    (0, vitest_1.describe)("is_date_between_days()", function () {
        var date_start = new Date("2026-01-01 07:45:12");
        var date_end = new Date("2026-01-07 12:34:56");
        (0, vitest_1.it)("should return whether the specified date is in the date range or not", function () {
            var date_in_range = new Date("2026-01-02 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between_days(date_in_range, date_start, date_end)).toBe(true);
            var date_before_range = new Date("2025-12-31 23:59:59");
            (0, vitest_1.expect)(DateUtils.is_date_between_days(date_before_range, date_start, date_end)).toBe(false);
            var date_after_range = new Date("2026-01-08 12:34:57");
            (0, vitest_1.expect)(DateUtils.is_date_between_days(date_after_range, date_start, date_end)).toBe(false);
        });
        (0, vitest_1.it)("should return true if the specified date is on the same day than the range start or range end", function () {
            var date_start_same_day = new Date("2026-01-01 00:00:00");
            (0, vitest_1.expect)(DateUtils.is_date_between_days(date_start_same_day, date_start, date_end)).toBe(true);
            var date_end_same_day = new Date("2026-01-07 23:59:59");
            (0, vitest_1.expect)(DateUtils.is_date_between_days(date_end_same_day, date_start, date_end)).toBe(true);
        });
    });
    (0, vitest_1.describe)("french_datestring_to_date()", function () {
        var expected = new Date("2026-01-01 00:00:00").getTime();
        (0, vitest_1.it)("should return an equivalent Date object if the string is in the proper format", function () {
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("01-01-2026").getTime()).toBe(expected);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("01-01-26").getTime()).toBe(expected);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("01/01/2026").getTime()).toBe(expected);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("01/01/26").getTime()).toBe(expected);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("2026-01-01")).toBe(null);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("2026/01/01")).toBe(null);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("2026-01-01 00:00:00")).toBe(null);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date("")).toBe(null);
            (0, vitest_1.expect)(DateUtils.french_datestring_to_date(null)).toBe(null);
        });
    });
    (0, vitest_1.describe)("get_range_month()", function () {
        var date_start = new Date("2026-01-01 00:00:00");
        var date_end = new Date("2026-02-01 00:00:00");
        (0, vitest_1.it)("should return an array containing the beginning of the month from the specified date, and the beginning of next month", function () {
            var expected = [date_start.getTime(), date_end.getTime()];
            (0, vitest_1.expect)(DateUtils.get_range_month(new Date("2026-01-15")).map(function (e) { return e.getTime(); })).toEqual(expected);
            (0, vitest_1.expect)(DateUtils.get_range_month(new Date("2026-02-15")).map(function (e) { return e.getTime(); })).not.toEqual(expected);
            (0, vitest_1.expect)(DateUtils.get_range_month(new Date("2026-01-01 00:00:00")).map(function (e) { return e.getTime(); })).toEqual(expected);
            (0, vitest_1.expect)(DateUtils.get_range_month(new Date("2077-07-07")).map(function (e) { return e.getTime(); })).not.toEqual(expected);
        });
        (0, vitest_1.it)("should return an array containing the beginning of the current month, and the beginning of next month, if no parameter specified", function () {
            var date_now = new Date();
            var expected_now = [
                new Date(date_now.getFullYear(), date_now.getMonth(), 1).getTime(),
                new Date(date_now.getFullYear(), date_now.getMonth() + 1, 1).getTime()
            ];
            (0, vitest_1.expect)(DateUtils.get_range_month().map(function (e) { return e.getTime(); })).toEqual(expected_now);
        });
    });
    (0, vitest_1.describe)("get_range_week()", function () {
        var date_start = new Date("2026-01-05 00:00:00");
        var date_end = new Date("2026-01-12 00:00:00");
        (0, vitest_1.it)("should return an array containing the beginning of the week from the specified date, and the beginning of next week", function () {
            var expected = [date_start.getTime(), date_end.getTime()];
            (0, vitest_1.expect)(DateUtils.get_range_week(new Date("2026-01-10")).map(function (e) { return e.getTime(); })).toEqual(expected);
            (0, vitest_1.expect)(DateUtils.get_range_week(new Date("2026-01-04")).map(function (e) { return e.getTime(); })).not.toEqual(expected);
            (0, vitest_1.expect)(DateUtils.get_range_week(new Date("2026-01-10 00:00:00")).map(function (e) { return e.getTime(); })).toEqual(expected);
            (0, vitest_1.expect)(DateUtils.get_range_week(new Date("2077-07-07")).map(function (e) { return e.getTime(); })).not.toEqual(expected);
        });
    });
});
