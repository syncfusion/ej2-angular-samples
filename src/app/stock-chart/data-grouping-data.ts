export type IntervalType = 'Hours' | 'Days' | 'Weeks' | 'Months';

export interface IntervalOption { text: string; label: string; type: IntervalType; multiple: number; }
export interface RangeOption { text: string; label: string; days: number; }
export interface HourlyBar { x: Date; open: number; high: number; low: number; close: number; }

export const HOUR_MS: number = 3600000;
export const DAY_MS: number = 24 * HOUR_MS;
const TOTAL_POINTS: number = 26280; // 3 years x 365 days x 24 hours

export const intervals: IntervalOption[] = [
    { text: '1H', label: '1 Hour', type: 'Hours', multiple: 1 },
    { text: '4H', label: '4 Hours', type: 'Hours', multiple: 4 },
    { text: '12H', label: '12 Hours', type: 'Hours', multiple: 12 },
    { text: '1D', label: '1 Day', type: 'Days', multiple: 1 },
    { text: '1W', label: '1 Week', type: 'Weeks', multiple: 1 },
    { text: '1M', label: '1 Month', type: 'Months', multiple: 1 }
];

// 'days' is the length of the window that ends at the last data point. 0 means the whole data set.
export const ranges: RangeOption[] = [
    { text: '5D', label: '5 Days', days: 5 },
    { text: '1M', label: '1 Month', days: 30 },
    { text: '3M', label: '3 Months', days: 91 },
    { text: '6M', label: '6 Months', days: 182 },
    { text: '1Y', label: '1 Year', days: 365 },
    { text: 'All', label: 'All', days: 0 }
];

/**
 * Generates deterministic hourly OHLC data (no random values between page loads).
 * The first bar is 2022-01-02 00:00 and the last bar is 2024-12-31 23:00 .
 */
export function generateHourlyData(): HourlyBar[] {
    const data: HourlyBar[] = [];
    const start: number = new Date(2022, 0, 2).getTime();
    let seed: number = 20220102;
    const random: () => number = (): number => {
        seed = (seed + 0x6D2B79F5) | 0;
        let t: number = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // Smooth market cycles plus a mean-reverting random walk keep the price in a realistic band.
    const target: (i: number) => number = (i: number): number =>
        150 + 35 * Math.sin(i / 3600) + 15 * Math.sin(i / 640) + i * 0.0009;
    let deviation: number = 0;
    let price: number = target(0);
    for (let i: number = 0; i < TOTAL_POINTS; i++) {
        const open: number = price;
        deviation = deviation * 0.985 + (random() - 0.5) * 2.4;
        const close: number = Math.max(5, target(i + 1) + deviation);
        const high: number = Math.max(open, close) * (1 + random() * 0.004);
        const low: number = Math.min(open, close) * (1 - random() * 0.004);
        data.push({ x: new Date(start + i * HOUR_MS), open: round(open), high: round(high), low: round(low), close: round(close) });
        price = close;
    }
    return data;
}

export function round(value: number): number {
    return Math.round(value * 100) / 100;
}

/** Start of the data-grouping bucket (browser local time, weeks start on Sunday) the date belongs to. */
export function bucketStart(date: Date, interval: IntervalOption): number {
    const y: number = date.getFullYear();
    const m: number = date.getMonth();
    const d: number = date.getDate();
    switch (interval.type) {
    case 'Hours':
        return new Date(y, m, d, Math.floor(date.getHours() / interval.multiple) * interval.multiple).getTime();
    case 'Days':
        return new Date(y, m, d).getTime();
    case 'Weeks':
        return new Date(y, m, d - date.getDay()).getTime();
    default:
        return new Date(y, m, 1).getTime();
    }
}

export function countBars(data: HourlyBar[], interval: IntervalOption): number {
    let count: number = 0;
    let last: number = NaN;
    for (const bar of data) {
        const key: number = bucketStart(bar.x, interval);
        if (key !== last) {
            count++;
            last = key;
        }
    }
    return count;
}

export function formatDate(date: Date): string {
    const pad: (n: number) => string = (n: number): string => (n < 10 ? '0' : '') + n;
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}
