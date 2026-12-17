import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    IStockChartEventArgs, StockChartComponent, StockChartModule, ChartAllModule, RangeNavigatorAllModule,
    DateTimeService, CandleSeriesService, TooltipService, CrosshairService, ZoomService, DataGroupingService
} from '@syncfusion/ej2-angular-charts';
import { DropDownListModule, ChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { loadStockChartTheme } from './theme-color';
import { IntervalOption, RangeOption, HourlyBar, HOUR_MS, DAY_MS, intervals, ranges, generateHourlyData, countBars, formatDate } from './data-grouping-data';

/**
 * Sample for Stock Chart data grouping with interval and range selection
 */
@Component({
    selector: 'control-content',
    templateUrl: 'data-grouping.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    providers: [DateTimeService, CandleSeriesService, TooltipService, CrosshairService, ZoomService, DataGroupingService],
    imports: [StockChartModule, ChartAllModule, RangeNavigatorAllModule, DropDownListModule]
})
export class DataGroupingComponent {
    @ViewChild('stockChart')
    public stockChart: StockChartComponent;

    public hourlyData: HourlyBar[] = generateHourlyData();
    public dataStart: Date = this.hourlyData[0].x;
    // Exclusive end of the data (the instant after the last hourly bar).
    public dataEnd: Date = new Date(this.hourlyData[this.hourlyData.length - 1].x.getTime() + HOUR_MS);
    private totalBarsCache: { [key: string]: number } = {};

    public selectedInterval: IntervalOption = intervals[3];
    public selectedRange: RangeOption = ranges[1];

    public intervalData: object[] = intervals.map((i: IntervalOption) => ({ text: i.text, label: i.label }));
    public rangeData: object[] = ranges.map((r: RangeOption) => ({ text: r.text, label: r.label }));
    public dropdownFields: object = { text: 'label', value: 'text' };

    public data: HourlyBar[] = this.visibleData();
    public dataGrouping: object = this.groupingSettings();

    public title: string = 'NOVA/USD Price History';
    public border: Object = { width: 0 };
    public chartArea: Object = { border: { width: 0 } };
    public primaryXAxis: Object = {
        valueType: 'DateTime', majorGridLines: { width: 0 }, crosshairTooltip: { enable: true }, edgeLabelPlacement: 'Shift'
    };
    public primaryYAxis: Object = {
        title: 'Price (USD)', labelFormat: '${value}', opposedPosition: false, labelPosition: 'Outside', tickPosition: 'Outside',
        lineStyle: { width: 0 }, majorTickLines: { height: 0 },
        crosshairTooltip: { enable: true }
    };
    public tooltip: Object = { enable: true };
    public crosshair: Object = { enable: true, lineType: 'Both' };
    public zoomSettings: Object = {
        enableSelectionZooming: true, enableMouseWheelZooming: true, enablePinchZooming: true, enablePan: true, mode: 'X'
    };

    public intervalChip: string;
    public intervalStat: string;
    public rangeChip: string;
    public rangeStat: string;

    constructor() {
        this.updateInfo(this.data);
    }

    public load(args: IStockChartEventArgs): void {
        loadStockChartTheme(args);
    }

    /** Returns the [from, to) window of the selected range, `to` being exclusive. */
    private getWindow(): { from: Date, to: Date } {
        if (this.selectedRange.days === 0) {
            return { from: this.dataStart, to: this.dataEnd };
        }
        return { from: new Date(this.dataEnd.getTime() - this.selectedRange.days * DAY_MS), to: this.dataEnd };
    }

    private visibleData(): HourlyBar[] {
        const win: { from: Date, to: Date } = this.getWindow();
        const from: number = win.from.getTime();
        const to: number = win.to.getTime();
        return this.hourlyData.filter((bar: HourlyBar) => bar.x.getTime() >= from && bar.x.getTime() < to);
    }

    private groupingSettings(): object {
        return {
            enabled: true,
            // Always group, using exactly the selected interval instead of a size picked from the plot width.
            forced: true,
            // A tiny pixel width keeps the plot-width capacity larger than any bar count, so the single unit below is always used.
            groupPixelWidth: 0.001,
            approximation: 'Ohlc',
            units: [{ intervalType: this.selectedInterval.type, intervals: [this.selectedInterval.multiple] }]
        };
    }

    private updateInfo(inView: HourlyBar[]): void {
        const key: string = this.selectedInterval.text;
        if (this.totalBarsCache[key] === undefined) {
            this.totalBarsCache[key] = countBars(this.hourlyData, this.selectedInterval);
        }
        const win: { from: Date, to: Date } = this.getWindow();
        const viewBars: number = countBars(inView, this.selectedInterval);
        this.intervalChip = 'Interval ' + key.toLowerCase();
        this.intervalStat = this.totalBarsCache[key].toLocaleString('en-US') + ' bars aggregated from ' +
            this.hourlyData.length.toLocaleString('en-US') + ' hourly points';
        this.rangeChip = 'Range ' + this.selectedRange.text;
        this.rangeStat = formatDate(win.from) + ' to ' + formatDate(win.to) + ', ' +
            viewBars.toLocaleString('en-US') + ' bars in view';
    }

    private apply(): void {
        const inView: HourlyBar[] = this.visibleData();
        this.stockChart.series[0].dataSource = inView;
        this.stockChart.series[0].dataGrouping = this.groupingSettings();
        this.stockChart.refresh();
        this.updateInfo(inView);
    }

    public intervalChange(args: ChangeEventArgs): void {
        this.selectedInterval = intervals.filter((i: IntervalOption) => i.text === args.value)[0];
        this.apply();
    }

    public rangeChange(args: ChangeEventArgs): void {
        this.selectedRange = ranges.filter((r: RangeOption) => r.text === args.value)[0];
        this.apply();
    }
}
