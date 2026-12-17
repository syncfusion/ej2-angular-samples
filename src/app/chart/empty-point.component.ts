import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { ILoadedEventArgs, ChartComponent, ChartAllModule } from '@syncfusion/ej2-angular-charts';
import { ChartSeriesType, EmptyPointMode } from '@syncfusion/ej2-charts';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { TextBox, ChangedEventArgs } from '@syncfusion/ej2-inputs';
import { Browser } from '@syncfusion/ej2-base';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { loadChartTheme } from './theme-color';

/**
 * Theme-aware colours for the sample. Resolved from the active chart theme inside the chart's load event,
 * so the series, labels, tooltip and axes follow every theme switch (light, dark and high contrast).
 */
let emptyPointAccent: any = '#D81B60';

const getEmptyPointPalette = (theme: string): { series: string, empty: string, accent: string, text: string, muted: string, grid: string, tipFill: string, tipText: string } => {
    const name: string = (theme || '').toLowerCase();
    const contrast: boolean = name.indexOf('contrast') > -1;
    const dark: boolean = contrast || name.indexOf('dark') > -1;
    // [series light, series dark, empty-point light, empty-point dark, missing label light, missing label dark]
    const accents: { [key: string]: string[] } = {
        material3: ['#6200EE', '#BB86FC', '#FF9800', '#FFB74D', '#D81B60', '#FF5C8D'],
        tailwind: ['#4F46E5', '#818CF8', '#F59E0B', '#FCD34D', '#E11D48', '#FB7185'],
        fluent2: ['#7C3AED', '#A78BFA', '#0EA5A4', '#2DD4BF', '#D13438', '#FF6B6B'],
        bootstrap5: ['#FD7E14', '#FFA94D', '#6F42C1', '#B197FC', '#DC3545', '#FF6B7A'],
        highcontrast: ['#00E5FF', '#00E5FF', '#FFEA00', '#FFEA00', '#FF4081', '#FF4081']
    };
    const key: string = contrast ? 'highcontrast' : ['tailwind', 'fluent2', 'bootstrap5'].filter((k: string) => name.indexOf(k) === 0)[0] || 'material3';
    const c: string[] = accents[key];
    const i: number = dark ? 1 : 0;
    return {
        series: c[i], empty: c[2 + i], accent: c[4 + i],
        text: contrast ? '#FFFFFF' : dark ? '#F3F4F6' : '#1F2937', muted: contrast ? '#FFFFFF' : dark ? '#9CA3AF' : '#6B7280',
        grid: contrast ? '#6B7280' : dark ? '#374151' : '#E5E7EB',
        tipFill: contrast ? '#FFFFFF' : dark ? '#F9FAFB' : '#111827', tipText: contrast || dark ? '#111827' : '#FFFFFF'
    };
};

const applyEmptyPointTheme = (chart: any): void => {
    const p: any = getEmptyPointPalette(chart.theme);
    const label: any = { color: p.muted, fontFamily: 'inherit', size: '12px' };
    emptyPointAccent = p.accent;
    chart.background = 'transparent';
    chart.titleStyle = { color: p.text, fontWeight: '600', size: '16px', fontFamily: 'inherit' };
    chart.subTitleStyle = { color: p.muted, size: '12px', fontFamily: 'inherit' };
    chart.chartArea.border.width = 0;
    chart.primaryXAxis.labelStyle = label;
    chart.primaryXAxis.lineStyle = { width: 1, color: p.grid };
    chart.primaryYAxis.labelStyle = label;
    chart.primaryYAxis.titleStyle = { color: p.muted, fontWeight: '500', size: '12px', fontFamily: 'inherit' };
    chart.primaryYAxis.majorGridLines = { width: 1, color: p.grid, dashArray: '3,3' };
    chart.tooltip.fill = p.tipFill;
    chart.tooltip.border = { width: 0 };
    chart.tooltip.textStyle = { color: p.tipText, size: '12px', fontFamily: 'inherit' };
    chart.tooltip.headerTextStyle = { color: p.tipText, fontWeight: '600', size: '12px', fontFamily: 'inherit' };
    const series: any = chart.series[0];
    series.fill = p.series;
    series.emptyPointSettings.fill = p.empty;
    series.emptyPointSettings.border = { width: 2, color: p.empty };
    const callout: HTMLElement = document.getElementById('empty-point-callout');
    if (callout) {
        callout.style.setProperty('--ep-accent', p.accent);
        callout.style.setProperty('--ep-tint', p.accent + '26');
        callout.style.setProperty('--ep-text', p.text);
        callout.style.setProperty('--ep-muted', p.muted);
        callout.style.setProperty('--ep-line', p.grid);
    }
};

// Adds the original record values to the tooltip and flags the missing X or Y field.
const describeValue = (value: any): string => value === null ? 'null' : value === undefined ? 'undefined' : value === '' ? '"" (empty string)' : String(value);
const describeMissingPoint = (args: any): void => {
    const raw: any = args.data && args.data.rawData;
    if (!raw) { return; }
    const missingX: boolean = raw.x === null || raw.x === undefined || raw.x === '';
    const missingY: boolean = raw.y === null || raw.y === undefined;
    if (missingX) { args.headerText = args.headerText + ' (X = ' + describeValue(raw.x) + ')'; }
    args.text = 'Total medals: <b>' + describeValue(raw.y) + '</b>' + (missingY ? ' (missing Y)' : '');
};

// Highlights only the label of the record whose X value is missing (the xValueText replacement) on the category axis.
const highlightMissingXLabel = (args: any): void => {
    const settings: any = args.axis.series[0].emptyPointSettings;
    if (args.axis.name === 'primaryXAxis' && settings.xValueMode === 'Show' && settings.xValueText && args.text === settings.xValueText) {
        args.labelStyle.color = emptyPointAccent;
        args.labelStyle.fontWeight = '700';
    }
};

/**
 * Sample for empty points with null X values (xValueMode, xValueText) and null Y values (mode)
 */
@Component({
    selector: 'control-content',
    templateUrl: 'empty-point.html',
    styleUrls: ['chart.style.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [SBActionDescriptionComponent, ChartAllModule, SBDescriptionComponent]
})
export class EmptyPointChartComponent implements OnInit {
    public defaultText: string = 'Unknown country';
    public data: Object[] = [
        { x: 'United States', y: 113 },
        { x: 'China', y: 89 },
        { x: 'Japan', y: 58 },
        { x: null, y: 64 },
        { x: 'ROC', y: 71 },
        { x: 'Australia', y: 46 },
        { x: 'Netherlands', y: null },
        { x: 'France', y: 33 },
        { x: 'Germany', y: 37 },
        { x: 'Italy', y: 40 }
    ];
    //Initializing Primary X Axis
    public primaryXAxis: Object = {
        valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 },
        labelIntersectAction: Browser.isDevice ? 'Rotate45WithTrim' : 'Trim', edgeLabelPlacement: 'Shift'
    };
    //Initializing Primary Y Axis
    public primaryYAxis: Object = {
        title: 'Total medals', minimum: 0, maximum: 120, interval: 20,
        lineStyle: { width: 0 }, majorTickLines: { width: 0 }
    };
    public chartArea: Object = { border: { width: 0 } };
    public marker: Object = { visible: false, width: 7, height: 7, isFilled: true, dataLabel: { visible: true, position: 'Outer' } };
    public emptyPointSettings: Object = {
        mode: 'Gap', xValueMode: 'Show', xValueText: this.defaultText,
        fill: '#EF4444', border: { width: 2, color: '#EF4444' }
    };
    // custom code start
    public axisLabelRender(args: any): void {
        highlightMissingXLabel(args);
    }
    public tooltipRender(args: any): void {
        describeMissingPoint(args);
    }

    public load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
        applyEmptyPointTheme(args.chart);
    };
    // custom code end
    public tooltip: Object = { enable: true, header: '${point.x}', format: 'Total medals: <b>${point.y}</b>' };
    public title: string = 'Tokyo 2020 Olympic medal table';
    public subTitle: string = 'Total medals won by leading nations, including records with a missing country name or medal count.';
    @ViewChild('chart')
    public chart: ChartComponent;
    public legendSettings: Object = { visible: false };
    public seriesType: DropDownList;
    public pointMode: DropDownList;
    public xValueMode: DropDownList;
    public xValueText: TextBox;
    ngOnInit(): void {
        this.seriesType = new DropDownList({
            index: 0, width: '100%',
            change: () => {
                const type: string = this.seriesType.value.toString();
                this.chart.series[0].type = <ChartSeriesType>type;
                this.chart.series[0].opacity = type === 'Area' ? 0.6 : 1;
                this.chart.series[0].marker.visible = type !== 'Column' && type !== 'Bar';
                this.chart.refresh();
            }
        });
        this.seriesType.appendTo('#seriestype');
        this.pointMode = new DropDownList({
            index: 0, width: '100%',
            change: () => {
                this.chart.series[0].emptyPointSettings.mode = <EmptyPointMode>this.pointMode.value.toString();
                this.chart.refresh();
            }
        });
        this.pointMode.appendTo('#emptyPointMode');
        this.xValueMode = new DropDownList({
            index: 2, width: '100%',
            change: () => {
                this.chart.series[0].emptyPointSettings.xValueMode = <any>this.xValueMode.value.toString();
                this.xValueText.enabled = this.xValueMode.value.toString() === 'Show';
                this.chart.refresh();
            }
        });
        this.xValueMode.appendTo('#xValueMode');
        this.xValueText = new TextBox({
            value: this.defaultText, placeholder: 'Enter label text', width: '100%',
            change: (args: ChangedEventArgs) => {
                this.chart.series[0].emptyPointSettings.xValueText = args.value ? args.value.trim() : '';
                this.chart.refresh();
            }
        });
        this.xValueText.appendTo('#xvaluetext');
    }
}
