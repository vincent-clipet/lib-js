/**
 * Checks if a Date is between 2 dates from an interval
 * If both dates from the interval are null, returns true
 * @param date_to_check Date to check
 * @param date_start Interval starting date. If not specified, we only check if date_to_check < date_end
 * @param date_end Interval ending date. If not specified, we only check if date_to_check >= date_start
 */
export function is_date_between(date_to_check: Date, date_start: Date, date_end: Date): boolean {
    if (!date_start && !date_end) {
        return true;
    } else if (!date_start) {
        return date_to_check < date_end;
    } else if (!date_end) {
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
export function is_date_between_strict(date_to_check: Date, date_start: Date, date_end: Date): boolean {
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
export function is_date_between_days(date_to_check: Date, date_start: Date, date_end: Date): boolean {
    const start = new Date(date_start.getTime());
    start.setHours(0, 0, 0, 0);
    const end = new Date(date_end.getTime());
    end.setHours(23, 59, 59, 999);
    return date_to_check >= start && date_to_check <= end;
}


/**
 * Converts a date in French format ("01/01/2026" or "01-01-2026") into a valid Date object
 * @param {string} french_date Valid formats : DD/MM/YYYY, DD/MM/YY, DD-MM-YYYY, DD-MM-YY
 */
export function french_datestring_to_date(french_date: string): Date | null {
    const regex = /^(?:0[1-9]|[12]\d|3[01])[\/-](?:0[1-9]|1[0-2])[\/-](?:\d{2}|\d{4})$/;
    if (french_date === null || french_date === undefined || !french_date.match(regex)) {
        return null;
    }

    let [day, month, year]: [number, number, number] = french_date
        .split(/[\-\/]/)
        .map(Number) as [number, number, number];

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
export function get_range_month(date: Date = new Date()): [Date, Date] {
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 1);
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
export function get_range_week(date: Date = new Date()): [Date, Date] {
    const copy = new Date(date.getTime());
    copy.setHours(0, 0, 0, 0);

    const current_day = copy.getDay();

    /** Number of days since the beginning of the week (Monday => 0; Sunday => 6) */
    const days_from_monday = (current_day === 0 ? 6 : current_day - 1);

    const start = new Date(copy.getTime());
    start.setDate(copy.getDate() - days_from_monday);

    const end = new Date(copy.getTime());
    end.setDate(start.getDate() + 7);

    return [start, end];
}


/**
 * Returns if the string given as parameter can be parsed as a date, and used to create a `new Date(str)` object.
 *
 * Supported formats :
 * - "2025-01-01"
 * - "2025-01-01 12:34:56"
 * - "2025-01-01T12:34:56Z"
 * - "2025-01-01T12:34:56-05:00"
 */
export function is_datestring(str: string): boolean {
    const regex_date = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/; // "2025-01-01"
    const regex_datetime = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]) ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/; // "2025-01-01 12:34:56"
    const regex_iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/; // "2025-01-01T12:34:56Z" or "2025-01-01T12:34:56-05:00"

    if (!regex_date.test(str) && !regex_datetime.test(str) && !regex_iso.test(str)) {
        return false;
    }

    const date = new Date(str);
    return !isNaN(date.getTime());
}