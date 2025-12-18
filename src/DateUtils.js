"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.is_date_between = is_date_between;
exports.is_date_between_strict = is_date_between_strict;
exports.is_date_between_days = is_date_between_days;
exports.french_datestring_to_date = french_datestring_to_date;
exports.get_range_month = get_range_month;
exports.get_range_week = get_range_week;
/**
 * Checks if a Date is between 2 dates from an interval
 * If both dates from the interval are null, returns true
 * @param date_to_check Date to check
 * @param date_start Interval starting date. If not specified, we only check if date_to_check < date_end
 * @param date_end Interval ending date. If not specified, we only check if date_to_check >= date_start
 */
function is_date_between(date_to_check, date_start, date_end) {
    if (!date_start && !date_end) {
        return true;
    }
    else if (!date_start) {
        return date_to_check < date_end;
    }
    else if (!date_end) {
        return date_to_check >= date_start;
    }
    return (date_to_check >= date_start && date_to_check < date_end);
}
/**
 * Checks if a Date is between 2 dates from an interval.
 * Only works if both dates from the interval are valid, returns false otherwise
 * @param date_to_check Date to check
 * @param date_start Interval starting date
 * @param date_end Interval ending date
 */
function is_date_between_strict(date_to_check, date_start, date_end) {
    if (!date_start || !date_end) {
        return false;
    }
    return is_date_between(date_to_check, date_start, date_end);
}
/**
 * Checks if a Date is between 2 days, including the full 2 days (00:00 -> 23:59) from the interval
 * Example :
 * - the starting date "2026-01-01 07:45:12" will be interpreted as "2026-01-01 00:00:00"
 * - the ending date "2026-01-07 12:34:56" will be interpreted as "2026-01-07 23:59:59"
 * @param {Date} date_to_check Date to check
 * @param {Date} date_start Interval starting date (full day included)
 * @param {Date} date_end Interval ending date (full day included)
 */
function is_date_between_days(date_to_check, date_start, date_end) {
    var start = new Date(date_start.getTime());
    start.setHours(0, 0, 0, 0);
    var end = new Date(date_end.getTime());
    end.setHours(23, 59, 59, 999);
    return date_to_check >= start && date_to_check <= end;
}
/**
 * Converts a date in French format ("01/01/2026" or "01-01-2026") into a valid Date object
 * @param {string} french_date Valid formats : DD/MM/YYYY, DD/MM/YY, DD-MM-YYYY, DD-MM-YY
 */
function french_datestring_to_date(french_date) {
    var regex = /^(?:0[1-9]|[12]\d|3[01])[\/-](?:0[1-9]|1[0-2])[\/-](?:\d{2}|\d{4})$/;
    if (french_date === null || french_date === undefined || !french_date.match(regex)) {
        return null;
    }
    var _a = french_date
        .split(/[\-\/]/)
        .map(Number), day = _a[0], month = _a[1], year = _a[2];
    if (year < 100) {
        year += 2000;
    }
    return new Date(year, month - 1, day);
}
/**
 * Returns a 2-elements array containing :
 * - [0] : date of the beginning of the month for the given Date
 * - [1] : date of the beginning of next month for the given Date
 * If not date is given as parameter, it will be the current month
 * Example : "2026-01-07" => ["2026-01-01 00:00:00", "2026-02-01 00:00:00]
 * @param date Date from which to get the beginning and end of month. If not specified, it will be the current Date
 */
function get_range_month(date) {
    if (date === void 0) { date = new Date(); }
    var start = new Date(date.getFullYear(), date.getMonth(), 1);
    var end = new Date(date.getFullYear(), date.getMonth() + 1, 1);
    return [start, end];
}
/**
 * Returns a 2-elements array containing :
 * - [0] : date of the beginning of the week for the given Date
 * - [1] : date of the beginning of next week for the given Date
 * If not date is given as parameter, it will be the current week
 * Example : "2026-01-07" => ["2026-01-05 00:00:00", "2026-01-12 00:00:00]
 * @param date Date from which to get the beginning and end of week. If not specified, it will be the current Date
 */
function get_range_week(date) {
    if (date === void 0) { date = new Date(); }
    var copy = new Date(date.getTime());
    copy.setHours(0, 0, 0, 0);
    var current_day = copy.getDay();
    /** Number of days since the beginning of the week (Monday => 0; Sunday => 6) */
    var days_from_monday = (current_day === 0 ? 6 : current_day - 1);
    var start = new Date(copy.getTime());
    start.setDate(copy.getDate() - days_from_monday);
    var end = new Date(copy.getTime());
    end.setDate(start.getDate() + 7);
    return [start, end];
}
