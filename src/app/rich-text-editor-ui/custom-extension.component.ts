import { ApplicationRef, Component, ComponentRef, createComponent, EnvironmentInjector, Input, ViewChild, ViewEncapsulation } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, editorDefineExtension, basicExtension, backgroundColorExtension, fontColorExtension, checklistExtension, tableExtension, imageExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { ChartAllModule } from '@syncfusion/ej2-angular-charts';
import { ChartTheme } from '@syncfusion/ej2-charts';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

interface ChartData {
    title: string;
    subTitle?: string;
    dataSource: { label: string; value: number }[];
}

interface ChartAttributes {
    chartData?: unknown;
}

const chartNode = 'chart';
const chartClass = 'e-rte-chart';
let chartHost: { environmentInjector: EnvironmentInjector; appRef: ApplicationRef };

const sampleChart: ChartData = {
    title: 'Quarterly Revenue',
    subTitle: 'Revenue performance by quarter',
    dataSource: [
        { label: 'Q1', value: 42 },
        { label: 'Q2', value: 58 },
        { label: 'Q3', value: 51 },
        { label: 'Q4', value: 73 }
    ]
};
const themeSettings: { [theme: string]: [ChartTheme, string[]] } = {
    'material': ['Material', ['#00bdae', '#357cd2', '#e56590', '#70ad47']],
    'material-dark': ['MaterialDark', ['#9ECB08', '#56AEFF', '#C57AFF', '#61EAA9']],
    'material3': ['Material3', ['#6355C7', '#00AEE0', '#FFB400', '#F7523F']],
    'material3-dark': ['Material3Dark', ['#4EAAFF', '#FA4EAB', '#FFF500', '#17EA58']],
    'fabric': ['Fabric', ['#4472c4', '#ed7d31', '#ffc000', '#70ad47']],
    'fabric-dark': ['FabricDark', ['#4472c4', '#ed7d31', '#ffc000', '#70ad47']],
    'bootstrap': ['Bootstrap', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
    'bootstrap-dark': ['BootstrapDark', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
    'bootstrap4': ['Bootstrap4', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
    'bootstrap5': ['Bootstrap5', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'bootstrap5-dark': ['Bootstrap5Dark', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'bootstrap5.3': ['Bootstrap5', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'bootstrap5.3-dark': ['Bootstrap5Dark', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
    'tailwind': ['Tailwind', ['#5A61F6', '#65A30D', '#334155', '#14B8A6']],
    'tailwind-dark': ['TailwindDark', ['#8B5CF6', '#22D3EE', '#F87171', '#4ADE80']],
    'tailwind3': ['Tailwind3', ['#2F4074', '#03B4B4', '#0D72DE', '#FF5733']],
    'tailwind3-dark': ['Tailwind3Dark', ['#8029F1', '#1ABC9C', '#0D72DE', '#FF5733']],
    'fluent': ['Fluent', ['#1AC9E6', '#DA4CB2', '#EDBB40', '#1BD565']],
    'fluent-dark': ['FluentDark', ['#1AC9E6', '#DA4CB2', '#EDBB40', '#1BD565']],
    'fluent2': ['Fluent2', ['#6200EE', '#09AF74', '#0076E5', '#CB3587']],
    'fluent2-dark': ['Fluent2Dark', ['#9BB449', '#2A72D5', '#43B786', '#E85F9C']],
    'fluent2-highcontrast': ['Fluent2HighContrast', ['#9BB449', '#2A72D5', '#43B786', '#E85F9C']],
    'highcontrast': ['HighContrast', ['#79ECE4', '#E98272', '#DFE6B6', '#C6E773']]
};

function getThemeSettings(): [ChartTheme, string[]] {
    const selectedTheme = location.hash.split('/')[1];
    return themeSettings[selectedTheme] || themeSettings.material;
}

function readChartData(raw: unknown): ChartData {
    try {
        const data: ChartData | null = typeof raw === 'string' ? JSON.parse(raw) : null;
        return data && Array.isArray(data.dataSource) ? data : sampleChart;
    } catch (e) {
        return sampleChart;
    }
}

@Component({
    selector: 'rte-chart-host',
    standalone: true,
    imports: [ChartAllModule],
    template: `
        <ejs-chart width="100%" height="320px" [theme]="theme" [title]="data.title" [subTitle]="data.subTitle || ''"
            [chartArea]="chartArea" [primaryXAxis]="primaryXAxis" [primaryYAxis]="primaryYAxis"
            [tooltip]="tooltip" [legendSettings]="legendSettings" (pointRender)="onPointRender($event)">
            <e-series-collection>
                <e-series type="Column" name="Revenue" [dataSource]="data.dataSource" xName="label" yName="value"
                    [columnWidth]="0.5" [cornerRadius]="cornerRadius" [marker]="marker"></e-series>
            </e-series-collection>
        </ejs-chart>`
})
class RteChartHostComponent {
    @Input() data!: ChartData;
    @Input() theme!: ChartTheme;
    @Input() colors: string[] = [];

    public chartArea = { border: { width: 0 } };
    public primaryXAxis = {
        valueType: 'Category',
        interval: 1,
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 },
        minorTickLines: { width: 0 }
    };
    public primaryYAxis = {
        title: 'Revenue (in thousands)',
        minimum: 0,
        interval: 20,
        majorTickLines: { width: 0 },
        lineStyle: { width: 0 },
        labelFormat: '${value}K'
    };
    public tooltip = {
        enable: true,
        header: '<b>Quarterly Revenue</b>',
        format: '${point.x}: $${point.y}K'
    };
    public legendSettings = { visible: false };
    public cornerRadius = { topLeft: 6, topRight: 6 };
    public marker = {
        dataLabel: {
            visible: true,
            position: 'Outer',
            format: '${value}K'
        }
    };

    public onPointRender(args: any): void {
        args.fill = this.colors[args.point.index % this.colors.length];
    }
}

function renderChart(host: HTMLElement, data: ChartData, current?: ComponentRef<RteChartHostComponent>): ComponentRef<RteChartHostComponent> {
    if (current) {
        current.setInput('data', data);
        return current;
    }

    const [theme, colors] = getThemeSettings();
    const ref = createComponent(RteChartHostComponent, {
        environmentInjector: chartHost.environmentInjector,
        hostElement: host
    });
    ref.setInput('data', data);
    ref.setInput('theme', theme);
    ref.setInput('colors', colors);
    chartHost.appRef.attachView(ref.hostView);
    return ref;
}

function createChartView(attrs: ChartAttributes) {
    const dom = document.createElement('div');
    dom.className = chartClass;
    dom.setAttribute('contenteditable', 'false');
    let chart = renderChart(dom, readChartData(attrs.chartData));
    return {
        dom: dom,
        update: (next: ChartAttributes): boolean => {
            if (attrs.chartData !== next.chartData) {
                chart = renderChart(dom, readChartData(next.chartData), chart);
                attrs = next;
            }
            return true;
        },
        ignoreMutation: function () {
            return true;
        },
        destroy: function () {
            chart.destroy();
        }
    };
}


function insertChart(editor: RichTextEditorUIComponent): void {
    editor.commands()
        .insertContent()
        .content({
            type: chartNode,
            attrs: {
                chartData: JSON.stringify(sampleChart)
            },
            children: []
        })
        .apply();
}

const chartExtension = editorDefineExtension({
    name: 'chart',
    selectNodeOnDelete: true,
    nodes: function () {
        return [{
            name: chartNode,
            group: 'block',
            leaf: true,
            attrs: [{
                name: 'chartData',
                type: 'string',
                default: ''
            }]
        }];
    },
    domSpecs: function () {
        return {
            nodes: {
                chart: {
                    toDOM: (attrs: ChartAttributes): [string, Record<string, string>] => {
                        return ['div', {
                            'class': chartClass,
                            'data-chart': String(attrs.chartData || '')
                        }];
                    },
                    parseDOM: [{
                        tag: 'div.' + chartClass,
                        getAttrs: (element: HTMLElement) => {
                            return {
                                chartData: element.getAttribute('data-chart') || ''
                            };
                        }
                    }]
                }
            }
        };
    },
    nodeViews: function () {
        return {
            chart: createChartView
        };
    }
});


@Component({
    selector: 'control-content',
    templateUrl: 'custom-extension.html',
    styleUrls: ['custom-extension.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class CustomExtensionComponent {
    @ViewChild('editor')
    public editor!: RichTextEditorUIComponent;

    constructor(environmentInjector: EnvironmentInjector, appRef: ApplicationRef) {
        chartHost = { environmentInjector, appRef };
    }

    public value: string =
        '<h3>Quarterly Business Performance</h3>' +
        '<p>The following report provides an overview of the company\'s ' +
        'quarterly revenue performance. The interactive chart below ' +
        'visualizes revenue trends throughout the year.</p>' +
        '<div class="' + chartClass + '" data-chart=\'' +
        JSON.stringify(sampleChart) +
        '\'></div>' +
        '<h4>Performance Summary</h4>' +
        '<p>The company achieved its highest revenue in the fourth quarter, ' +
        'with a total of <strong>$73,000</strong>. The overall revenue trend ' +
        'demonstrates positive growth throughout the year.</p>' +
        '<p>Hover over the chart columns to view individual revenue values. ' +
        'Use the <strong>Chart</strong> toolbar item to insert additional ' +
        'charts into the editor content.</p>';

    public tools: ToolbarSettingsModel = {
        items: [
            {
                id: 'insertChart',
                actionId: 'insertChart',
                tooltipText: 'Insert Chart',
                template:
                    '<button class="e-tbar-btn e-btn" tabindex="-1" id="insertChartBtn" style="width:100%" aria-label="Insert Chart">' +
                        '<span class="e-icons e-chart e-btn-icon e-icon-left"></span>' +
                        '<span class="e-tbar-btn-text">Chart</span>' +
                    '</button>'
            }, '|',
            'Bold', 'Italic', 'Underline', '|',
            'FontColor', 'BackgroundColor', '|',
            'BulletList', 'NumberedList', 'Checklist', '|',
            'Formats', 'Alignment', '|',
            'Link', 'Image', 'Table', '|',
            'Undo', 'Redo'
        ],
        itemClicked: (args) => {
            if (args.item && args.item.actionId === 'insertChart') {
                if (this.editor) { insertChart(this.editor); }
            }
        }
    };

    public extensions = [basicExtension, chartExtension, backgroundColorExtension, fontColorExtension, checklistExtension, tableExtension, imageExtension];
}
