import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { Switch, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { Browser } from '@syncfusion/ej2-base';
import { ILoadedEventArgs, ChartComponent, ChartAllModule, IAxisLabelRenderEventArgs, Axis, VisibleLabels } from '@syncfusion/ej2-angular-charts';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { loadChartTheme } from './theme-color';

/**
 * Sample for the allowDecimals axis property.
 */
@Component({
    selector: 'control-content',
    templateUrl: 'decimal-intervals.html',
    styleUrls: ['chart.style.css'],
    styles: [`
    .ad-labels-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; padding: 10px 0 14px; font-size: 13px; }
    .ad-labels-title code { font-size: 12px; }
    .ad-labels { display: inline-flex; flex-wrap: wrap; gap: 6px; }
    .ad-chip { display: inline-block; min-width: 28px; text-align: center; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; font-weight: 600; padding: 3px 8px; border-radius: 6px; background: rgba(99, 102, 241, .14); color: #6366f1; }
    .ad-chip-decimal { background: rgba(220, 38, 38, .12); color: #dc2626; text-decoration: line-through; }
    .ad-legend { font-size: 12px; margin: 8px 0; opacity: .85; }
    `],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [SBActionDescriptionComponent, ChartAllModule, SBDescriptionComponent]
})
export class DecimalIntervalsChartComponent implements OnInit {
    // Final medal table of the Milano Cortina 2026 Winter Olympics, countries ranked 14th to 17th.
    public medalTable: Object[] = [
        { country: 'Australia', gold: 3, silver: 2, bronze: 1 },
        { country: 'Great Britain', gold: 3, silver: 1, bronze: 1 },
        { country: 'Czechia', gold: 2, silver: 2, bronze: 1 },
        { country: 'Slovenia', gold: 2, silver: 1, bronze: 1 }
    ];
    public primaryXAxis: Object = {
        valueType: 'Category',
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 }
    };
    public primaryYAxis: Object = {
        title: 'Number of medals',
        // Medals are whole numbers, so the axis must not show labels such as 0.5 or 1.5.
        allowDecimals: false,
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 },
        majorGridLines: { dashArray: '4,4' }
    };
    public chartArea: Object = { border: { width: 0 } };
    public marker: Object = {
        dataLabel: { visible: true, position: 'Outer', font: { size: '13px', fontWeight: '600' } }
    };
    public cornerRadius: Object = { topLeft: 6, topRight: 6 };
    public legendSettings: Object = { visible: true, position: 'Top' };
    public title: string = 'Milano Cortina 2026 Winter Olympics – Medals Won, Ranks 14 to 17';
    public subTitle: string = 'Source: Milano Cortina 2026 final medal table, olympics.com';
    public width: string = Browser.isDevice ? '100%' : '85%';
    @ViewChild('chart')
    public chart: ChartComponent;

    // Draws the decimal labels in red, because a medal count can never be a fraction.
    public axisLabelRender(args: IAxisLabelRenderEventArgs): void {
        if (args.axis.name === 'primaryYAxis' && args.value % 1 !== 0) {
            args.labelStyle.color = '#DC2626';
            args.labelStyle.fontWeight = '600';
        }
    }
    // custom code start
    public load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
    }
    // custom code end
    /** Lists the Y-axis labels below the chart and marks the ones that no medal count can have. */
    public loaded(): void {
        const host: HTMLElement = document.getElementById('axisLabels');
        if (!host) { return; }
        host.innerHTML = '';
        (this.chart.primaryYAxis as Axis).visibleLabels.forEach((label: VisibleLabels) => {
            const chip: HTMLElement = document.createElement('span');
            const isDecimal: boolean = label.value % 1 !== 0;
            chip.className = 'ad-chip' + (isDecimal ? ' ad-chip-decimal' : '');
            chip.textContent = label.text as string;
            chip.title = isDecimal ? 'No country can win ' + label.text + ' medals' : label.text + ' medals';
            host.appendChild(chip);
        });
        document.getElementById('allowDecimalsValue').textContent = String(this.chart.primaryYAxis.allowDecimals);
    }
    ngOnInit(): void {
        // Toggles the allowDecimals property of the Y axis.
        const allowDecimals: Switch = new Switch({
            checked: false,
            change: (args: ChangeEventArgs) => {
                this.chart.primaryYAxis.allowDecimals = args.checked;
                this.chart.refresh();
            }
        });
        allowDecimals.appendTo('#allowDecimals');
    }
}
