import { Component, ViewChild, ViewEncapsulation, OnInit } from '@angular/core';
import {
    AccumulationChartComponent, AccumulationChartAllModule, IAccLoadedEventArgs, IAccResizeEventArgs, IAccPointRenderEventArgs, IAccTextRenderEventArgs, IAccTooltipRenderEventArgs,
    IPointEventArgs, ConnectorType
} from '@syncfusion/ej2-angular-charts';
import { SwitchModule, ChangeEventArgs as SwitchChangeArgs } from '@syncfusion/ej2-angular-buttons';
import { SliderModule, SliderChangeEventArgs } from '@syncfusion/ej2-angular-inputs';
import { DropDownListAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { Browser, Internationalization } from '@syncfusion/ej2-base';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { loadAccumulationChartTheme } from './theme-color';

/**
 * World Bank GDP (current US$, indicator NY.GDP.MKTP.CD, CC BY 4.0), latest value per economy, captured 2026-12-01.
 * Regional and income aggregates are removed and the rows are sorted by GDP, largest first.
 * Each row: [economy name, year, GDP in US$].
 */
const GDP_DATA: [string, number, number][] = [
    ["United States", 2025, 30769700000000],
    ["China", 2025, 19498039388043],
    ["Germany", 2025, 5050922925047],
    ["Japan", 2025, 4435162999977],
    ["United Kingdom", 2025, 4002587541846],
    ["India", 2025, 3956067115772],
    ["France", 2025, 3366315927447],
    ["Russian Federation", 2025, 2561310169359],
    ["Italy", 2025, 2551556954100],
    ["Canada", 2025, 2319899772426],
    ["Brazil", 2025, 2279920092492],
    ["Spain", 2025, 1906453309986],
    ["Korea, Rep.", 2025, 1872374961553],
    ["Mexico", 2025, 1832641364776],
    ["Australia", 2025, 1798518933689],
    ["Turkiye", 2025, 1597293229287],
    ["Indonesia", 2025, 1445642584164],
    ["Netherlands", 2025, 1332767651100],
    ["Saudi Arabia", 2025, 1276942933333],
    ["Switzerland", 2025, 1043529899251],
    ["Poland", 2025, 1035491784197],
    ["Belgium", 2025, 725466462860],
    ["Ireland", 2025, 721701359046],
    ["Argentina", 2025, 683097891619],
    ["Sweden", 2025, 668998664082],
    ["Israel", 2025, 610777842874],
    ["Singapore", 2025, 603869516999],
    ["Austria", 2025, 579470021095],
    ["Thailand", 2025, 577009981112],
    ["United Arab Emirates", 2024, 552324919096],
    ["Norway", 2025, 530755719439],
    ["Viet Nam", 2025, 514697215165],
    ["Philippines", 2025, 487086123720],
    ["Malaysia", 2025, 472193128645],
    ["Denmark", 2025, 462526660468],
    ["Colombia", 2025, 457410034203],
    ["Bangladesh", 2025, 456319229256],
    ["Romania", 2025, 428677977855],
    ["Hong Kong SAR, China", 2025, 427310315922],
    ["South Africa", 2025, 427184325997],
    ["Pakistan", 2025, 407307214476],
    ["Czechia", 2025, 391026962800],
    ["Egypt, Arab Rep.", 2025, 365254630180],
    ["Iran, Islamic Rep.", 2025, 362682115433],
    ["Chile", 2025, 357371159575],
    ["Portugal", 2025, 346639825142],
    ["Peru", 2025, 334854659182],
    ["Finland", 2025, 317039368820],
    ["Kazakhstan", 2025, 306239209650],
    ["Nigeria", 2025, 290794361542],
    ["Algeria", 2025, 287031225988],
    ["Greece", 2025, 280635521324],
    ["New Zealand", 2025, 264057413740],
    ["Iraq", 2025, 254367293538],
    ["Hungary", 2025, 246490213513],
    ["Qatar", 2025, 215559615385],
    ["Ukraine", 2025, 214233312784],
    ["Morocco", 2025, 182374250612],
    ["Kuwait", 2025, 157209026926],
    ["Slovak Republic", 2025, 154530066507],
    ["Uzbekistan", 2025, 147038081129],
    ["Kenya", 2025, 135941278879],
    ["Bulgaria", 2025, 130777235530],
    ["Ecuador", 2025, 130320560400],
    ["Puerto Rico (US)", 2025, 129368484000],
    ["Dominican Republic", 2025, 127407463759],
    ["Ethiopia", 2025, 126358758448],
    ["Guatemala", 2025, 123306008821],
    ["Angola", 2025, 122174889424],
    ["Ghana", 2025, 114209905279],
    ["Oman", 2025, 109604780696],
    ["Sri Lanka", 2025, 108825231671],
    ["Croatia", 2025, 105060182186],
    ["Costa Rica", 2025, 102904921157],
    ["Luxembourg", 2025, 101157829491],
    ["Serbia", 2025, 99953324473],
    ["Cote d'Ivoire", 2025, 99773555666],
    ["Venezuela, RB", 2025, 99661244156],
    ["Lithuania", 2025, 95210150818],
    ["Belarus", 2025, 93397215864],
    ["Congo, Dem. Rep.", 2025, 91030531317],
    ["Panama", 2025, 90462600000],
    ["Tanzania", 2025, 90143496090],
    ["Uruguay", 2025, 85347696278],
    ["Myanmar", 2025, 81665773810],
    ["Slovenia", 2025, 79648204979],
    ["Azerbaijan", 2025, 75937647059],
    ["Bolivia", 2025, 64768947525],
    ["Uganda", 2025, 61985829288],
    ["Jordan", 2025, 61610052535],
    ["Sudan", 2025, 60162634574],
    ["Cameroon", 2025, 58933453924],
    ["Tunisia", 2025, 57502836548],
    ["Macao SAR, China", 2025, 52061007670],
    ["Cambodia", 2025, 51267065843],
    ["Zimbabwe", 2025, 51215643906],
    ["Turkmenistan", 2025, 49828621356],
    ["Paraguay", 2025, 49278227554],
    ["Bahrain", 2025, 48965725532],
    ["Latvia", 2025, 48618869160],
    ["Libya", 2025, 48098909614],
    ["Estonia", 2025, 47030833799],
    ["Nepal", 2025, 45489810283],
    ["Cyprus", 2025, 41225787247],
    ["Honduras", 2025, 39601409103],
    ["Iceland", 2025, 38582528789],
    ["Georgia", 2025, 38143612855],
    ["Senegal", 2025, 37006536238],
    ["El Salvador", 2025, 36708110000],
    ["Bosnia and Herzegovina", 2025, 32599982936],
    ["Papua New Guinea", 2025, 32498658654],
    ["Haiti", 2025, 32077278409],
    ["Albania", 2025, 30540188271],
    ["Mali", 2025, 30069148581],
    ["Armenia", 2025, 29243452882],
    ["Zambia", 2025, 28879806220],
    ["Guinea", 2025, 28346024753],
    ["Malta", 2025, 27771821561],
    ["Burkina Faso", 2025, 27627297461],
    ["Guyana", 2025, 27097477218],
    ["Lebanon", 2024, 25971643441],
    ["Trinidad and Tobago", 2025, 25942749718],
    ["Mongolia", 2025, 25369107325],
    ["Benin", 2025, 24566420904],
    ["Jamaica", 2025, 22704903218],
    ["Kyrgyz Republic", 2025, 22623752095],
    ["Mozambique", 2025, 22337997046],
    ["Nicaragua", 2025, 22237167113],
    ["Niger", 2025, 21646191388],
    ["Chad", 2025, 21472835225],
    ["Gabon", 2025, 21427119323],
    ["Moldova", 2025, 20351796275],
    ["Botswana", 2025, 19928479839],
    ["Madagascar", 2025, 19620352036],
    ["North Macedonia", 2025, 19101199817],
    ["Lao PDR", 2025, 18302970219],
    ["Afghanistan", 2024, 17778508876],
    ["Tajikistan", 2025, 17660626562],
    ["West Bank and Gaza", 2025, 17167100000],
    ["Rwanda", 2025, 16372132990],
    ["Congo, Rep.", 2025, 16306633779],
    ["Mauritius", 2025, 16157804492],
    ["Bahamas, The", 2024, 15832800000],
    ["Namibia", 2025, 15080340654],
    ["Brunei Darussalam", 2025, 15031980994],
    ["Malawi", 2025, 14918276698],
    ["Somalia, Fed. Rep.", 2025, 12995200000],
    ["Equatorial Guinea", 2025, 12823210426],
    ["Kosovo", 2025, 12456403307],
    ["Togo", 2025, 11889949067],
    ["Mauritania", 2025, 11679910946],
    ["Monaco", 2024, 11125788838],
    ["Montenegro", 2025, 9232801465],
    ["Bermuda", 2024, 9194499000],
    ["Liechtenstein", 2024, 8905764270],
    ["New Caledonia", 2024, 8548919387],
    ["Barbados", 2025, 8016550000],
    ["Cayman Islands", 2024, 7765336505],
    ["Maldives", 2025, 7741066861],
    ["Sierra Leone", 2025, 7464157904],
    ["French Polynesia", 2024, 6323716355],
    ["Fiji", 2025, 6198013062],
    ["Liberia", 2025, 5245938900],
    ["Eswatini", 2025, 5160679613],
    ["Djibouti", 2025, 4624533092],
    ["Suriname", 2025, 4523657797],
    ["Andorra", 2025, 4500982732],
    ["Aruba", 2024, 4167588070],
    ["Faroe Islands", 2024, 4052937170],
    ["Bhutan", 2025, 3579320145],
    ["Curacao", 2024, 3561178212],
    ["Burundi", 2025, 3364713864],
    ["Belize", 2025, 3326500000],
    ["Central African Republic", 2025, 3066109226],
    ["Cabo Verde", 2025, 3056630435],
    ["St. Lucia", 2025, 2656444444],
    ["Gambia, The", 2025, 2593673988],
    ["Lesotho", 2025, 2573572920],
    ["Guinea-Bissau", 2025, 2527930273],
    ["Seychelles", 2025, 2387022853],
    ["Antigua and Barbuda", 2025, 2338196296],
    ["Timor-Leste", 2025, 1902180258],
    ["Sint Maarten (Dutch part)", 2025, 1887728480],
    ["Comoros", 2025, 1814920856],
    ["Solomon Islands", 2025, 1749572443],
    ["Turks and Caicos Islands", 2024, 1745378000],
    ["Grenada", 2025, 1420173229],
    ["Vanuatu", 2025, 1353658841],
    ["Samoa", 2025, 1287936622],
    ["St. Vincent and the Grenadines", 2025, 1255222222],
    ["St. Kitts and Nevis", 2025, 1183514815],
    ["Sao Tome and Principe", 2025, 981293587],
    ["Dominica", 2025, 723859259],
    ["Tonga", 2025, 679218219],
    ["Micronesia, Fed. Sts.", 2025, 501797600],
    ["Kiribati", 2025, 349227254],
    ["Palau", 2025, 345000000],
    ["Marshall Islands", 2025, 308000000],
    ["Naoero", 2025, 176040044],
    ["Tuvalu", 2025, 57345435]
];

interface Economy { name: string; year: number; gdp: number; rank: number; }

const economies: Economy[] = GDP_DATA.map((row: [string, number, number], i: number) =>
    ({ name: row[0], year: row[1], gdp: row[2], rank: i + 1 }));
const latestYear: number = economies.reduce((max: number, e: Economy) => Math.max(max, e.year), 0);

const intl: Internationalization = new Internationalization();
/** Number formatters shared by the labels, KPIs and tooltip. */
const formatUsd = (value: number): string => {
    if (value >= 1e12) { return '$' + intl.formatNumber(value / 1e12, { format: 'n2' }) + ' T'; }
    if (value >= 1e9) { return '$' + intl.formatNumber(value / 1e9, { format: 'n1' }) + ' B'; }
    return '$' + intl.formatNumber(value / 1e6, { format: 'n0' }) + ' M';
};
const formatPct = (value: number): string => intl.formatNumber(value, { format: value < 0.1 ? 'n2' : 'n1' }) + '%';

/**
 * Smart data labels for a crowded pie: world GDP by economy (World Bank).
 */
@Component({
    selector: 'control-content',
    templateUrl: 'smart-labels.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AccumulationChartAllModule, SwitchModule, SliderModule, DropDownListAllModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class SmartLabelsComponent implements OnInit {
    @ViewChild('pie')
    public pie: AccumulationChartComponent;
    private labelMode: string = 'name';
    private byName: { [name: string]: Economy } = {};

    public compact: boolean = Browser.isDevice;
    public narrow: boolean = Browser.isDevice;
    public title: string = 'World GDP by Economy (Current US$)';
    public subTitle: string = 'Source: World Bank, GDP (current US$), 2025';
    public titleStyle: Object = { fontWeight: '600', size: '16px', textAlignment: 'Center' };
    public subTitleStyle: Object = { size: '12px', textAlignment: 'Center' };
    public points: { x: string, y: number }[] = [];
    public slices: number = 60;
    public countText: string = '';
    public countMax: number = 200;
    public groupTo: string = '60';
    public legendSettings: Object = { visible: true, position: 'Right', textStyle: { size: '11px' } };
    public tooltip: Object = { enable: true, header: '', enableHighlight: true, enableTextWrap: true, textStyle: { size: Browser.isDevice ? '10px' : '12px' } };
    public accessibility: Object = {};
    public border: Object = { width: 0 };
    public animation: Object = { enable: !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) };
    public dataLabel: Object = {
        visible: true, position: 'Outside', maxWidth: 100, textOverflow: 'Ellipsis', textWrap: 'Normal',
        connectorStyle: { type: 'Line', length: '20px', width: 1 }, font: { size: '11px', fontWeight: '500' }
    };
    public sliderTooltip: Object = { isVisible: true, placement: 'Before' };
    public listFields: Object = { text: 'value', value: 'value' };
    public textFields: Object = { text: 'text', value: 'value' };
    public overflowList: Object[] = [{ value: 'Ellipsis' }, { value: 'Clip' }, { value: 'Wrap' }];
    public connectorList: Object[] = [{ value: 'Line' }, { value: 'Curve' }];
    public textList: Object[] = [{ text: 'Economy', value: 'name' }, { text: 'Economy and share', value: 'share' }];

    ngOnInit(): void {
        this.applyData();
    }

    private applyData(): void {
        economies.forEach((e: Economy) => { this.byName[e.name] = e; });
        this.points = economies.map((e: Economy) => ({ x: e.name, y: e.gdp / 1e9 }));
        // Compact layout for phones and narrow sample panes.
        this.compact = Browser.isDevice || (document.getElementById('container') ? document.getElementById('container').offsetWidth < 640 : false);
        this.narrow = this.compact;
        this.slices = this.compact ? 20 : 60;
        this.groupTo = String(this.slices);
        this.countText = String(this.slices);
        this.countMax = Math.ceil(economies.length / 10) * 10;
        this.titleStyle = { fontWeight: '600', size: this.compact ? '14px' : '16px', textAlignment: 'Center' };
        this.subTitleStyle = { size: this.compact ? '11px' : '12px', textAlignment: 'Center' };
        this.legendSettings = { visible: true, position: this.compact ? 'Bottom' : 'Right', textStyle: { size: '11px' } };
        this.accessibility = { accessibilityDescription: 'Pie chart of gross domestic product by economy. The largest ' + this.slices + ' economies are shown as slices and the rest are grouped as Others.' };
        this.dataLabel = {
            visible: true, position: 'Outside', maxWidth: this.compact ? 65 : 100, textOverflow: 'Ellipsis', textWrap: 'Normal',
            connectorStyle: { type: 'Line', length: this.compact ? '8px' : '20px', width: 1 }, font: { size: this.compact ? '9px' : '11px', fontWeight: '500' }
        };
    }

    /** Redraw without animation after a property change (same approach as the Grouping sample). */
    private redraw(): void {
        if (!this.pie || this.pie.isDestroyed) { return; }
        this.pie.series[0].animation.enable = false;
        this.pie.refresh();
    }

    public smartChange(e: SwitchChangeArgs): void {
        this.pie.enableSmartLabels = e.checked;
        this.redraw();
    }
    public countChange(e: Event): void {
        const value: number = +(e.target as HTMLInputElement).value;
        this.pie.series[0].groupTo = String(value);
        this.countText = value >= economies.length ? 'All' : String(value);
        this.redraw();
    }
    public overflowChange(e: { value: string }): void {
        const label = this.pie.series[0].dataLabel;
        if (e.value === 'Wrap') { label.textWrap = 'Wrap'; } else { label.textWrap = 'Normal'; label.textOverflow = e.value as 'Ellipsis' | 'Clip'; }
        this.redraw();
    }
    // Switch between the narrow and wide layouts when the window or sample pane is resized.
    public resized(args: IAccResizeEventArgs): void {
        const isNarrow: boolean = Browser.isDevice || args.currentSize.width < 640;
        if (isNarrow === this.narrow) { return; }
        this.narrow = isNarrow;
        const series = this.pie.series[0];
        this.pie.legendSettings.position = isNarrow ? 'Bottom' : 'Right';
        series.radius = isNarrow ? '40%' : '66%';
        series.dataLabel.maxWidth = isNarrow ? 65 : 100;
        series.dataLabel.connectorStyle.length = isNarrow ? '8px' : '20px';
        series.dataLabel.font.size = isNarrow ? '9px' : '11px';
        setTimeout(() => this.redraw(), 0);
    }
    public widthChange(e: Event): void {
        const value: number = +(e.target as HTMLInputElement).value;
        this.pie.series[0].dataLabel.maxWidth = value;
        this.redraw();
    }
    public connectorChange(e: { value: string }): void {
        this.pie.series[0].dataLabel.connectorStyle.type = e.value as ConnectorType;
        this.redraw();
    }
    public textChange(e: { value: string }): void {
        this.labelMode = e.value;
        this.redraw();
    }

    // custom code start
    public pointRender(args: IAccPointRenderEventArgs): void {
        args.border = { width: 1, color: args.fill };
    }
    public load(args: IAccLoadedEventArgs): void {
        loadAccumulationChartTheme(args);
        const theme: string = (args.accumulation.theme as string).toLowerCase();
        args.accumulation.series[0].border.color = /dark|highcontrast/.test(theme) ? '#1f2937' : '#ffffff';
    }
    // custom code end
    public textRender(args: IAccTextRenderEventArgs): void {
        const name: string = String(args.point.x);
        args.text = this.labelMode === 'share' ? name + ': ' + formatPct(args.point.percentage) : name;
    }
    public tooltipRender(args: IAccTooltipRenderEventArgs): void {
        const point = args.point;
        const economy: Economy = this.byName[String(point.x)];
        const yearNote: string = economy && economy.year < latestYear ? ' (' + economy.year + ')' : '';
        args.text = '<b>' + point.x + '</b><br/>GDP: <b>' + formatUsd((point.y as number) * 1e9) + '</b>' + yearNote +
            '<br/>Share: <b>' + formatPct(point.percentage) + '</b>' + (economy ? '<br/>Rank: <b>#' + economy.rank + '</b>' : '');
    }
}
