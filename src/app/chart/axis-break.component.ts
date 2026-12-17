import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import {
    ChartComponent, ChartAllModule, ILoadedEventArgs, AxisBreakService,
    ColumnSeriesService, CategoryService, DataLabelService, TooltipService
} from '@syncfusion/ej2-angular-charts';
import { Browser } from '@syncfusion/ej2-base';
import { ChangeEventArgs as CheckBoxChangeEventArgs } from '@syncfusion/ej2-buttons';
import { ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { ChangeEventArgs as NumericChangeEventArgs, ColorPickerEventArgs, SliderChangeEventArgs } from '@syncfusion/ej2-inputs';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ColorPickerModule, NumericTextBoxModule, SliderModule } from '@syncfusion/ej2-angular-inputs';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { loadChartTheme } from './theme-color';

/**
 * Sample for Axis Break
 */
@Component({
    selector: 'control-content',
    templateUrl: 'axis-break.html',
    styleUrls: ['chart.style.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [
        ChartAllModule, CheckBoxModule, DropDownListModule, NumericTextBoxModule, SliderModule, ColorPickerModule,
        SBActionDescriptionComponent, SBDescriptionComponent
    ],
    providers: [ColumnSeriesService, AxisBreakService, CategoryService, DataLabelService, TooltipService]
})
export class AxisBreakChartComponent {
    @ViewChild('chart')
    public chart: ChartComponent;

    public data: Object[] = [
        { country: 'China', generation: 10583.36 },
        { country: 'United States', generation: 4519.79 },
        { country: 'India', generation: 2081.60 },
        { country: 'Russia', generation: 1192.79 },
        { country: 'Japan', generation: 1029.86 },
        { country: 'Brazil', generation: 750.53 },
        { country: 'Canada', generation: 652.44 },
        { country: 'South Korea', generation: 624.66 },
        { country: 'France', generation: 569.98 },
        { country: 'Germany', generation: 500.47 }
    ];

    // Initializing Primary X Axis
    public primaryXAxis: Object = {
        valueType: 'Category',
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 },
        labelIntersectAction: Browser.isDevice ? 'Rotate45' : 'Wrap'
    };

    // Initializing Primary Y Axis
    public primaryYAxis: Object = {
        title: 'Electricity generation (TWh)',
        labelFormat: 'n0',
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 },
        majorGridLines: { dashArray: '3,3' },
        breaks: [{
            enable: true, start: 5000, end: 10000, gap: 14, lineType: 'Wave', fill: '#CBD5E1', opacity: 1,
            border: { color: '#64748B', width: 1 }, amplitude: 4, frequency: 6
        }]
    };

    public chartArea: Object = { border: { width: 0 } };
    public cornerRadius: Object = { topLeft: 6, topRight: 6 };
    public marker: Object = {
        dataLabel: { visible: true, position: 'Outer', format: 'n0', font: { size: '11px', fontWeight: '600' } }
    };
    public title: string = 'Top 10 Electricity Producers, 2025';
    public subTitle: string = 'Source: Ember and Energy Institute – Statistical Review of World Energy, via Our World in Data';
    public legendSettings: Object = { visible: false };
    public tooltip: Object = { enable: true, header: '', format: '<b>${point.x}</b><br/>${point.y} TWh' };
    public width: string = '100%';
    public height: string = Browser.isDevice ? '340px' : '380px';

    // Property panel values
    public breakMax: number = 10500;
    public breakStep: number = 500;
    public lineTypes: string[] = ['Wave', 'ZigZag', 'Curve', 'Straight', 'None'];
    public sliderTooltip: Object = { isVisible: true, placement: 'Before' };

    // custom code start
    public load(args: ILoadedEventArgs): void {
        loadChartTheme(args);
    }
    // custom code end

    private get yBreak(): any {
        return this.chart.primaryYAxis.breaks[0];
    }

    public enableChange(args: CheckBoxChangeEventArgs): void {
        this.yBreak.enable = args.checked;
        this.chart.dataBind();
    }

    public startChange(args: NumericChangeEventArgs): void {
        this.yBreak.start = args.value;
        this.chart.dataBind();
    }

    public endChange(args: NumericChangeEventArgs): void {
        this.yBreak.end = args.value;
        this.chart.dataBind();
    }

    public lineTypeChange(args: DropDownChangeEventArgs): void {
        this.yBreak.lineType = args.value;
        this.chart.dataBind();
    }

    public gapChange(e: Event): void {
        let gap: number = +(document.getElementById('breakGap') as HTMLInputElement).value;
        this.yBreak.gap = gap;
        this.chart.dataBind();
    }

    public fillChange(args: ColorPickerEventArgs): void {
        this.yBreak.fill = args.currentValue.hex;
        this.chart.dataBind();
    }

    public opacityChange(e: Event): void {
        let opacity: number = +(document.getElementById('breakOpacity') as HTMLInputElement).value;
        this.yBreak.opacity = opacity;
        this.chart.dataBind();
    }
}
