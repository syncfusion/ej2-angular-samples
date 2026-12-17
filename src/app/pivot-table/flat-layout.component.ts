import { Component, OnInit, ViewChild } from '@angular/core';
import { IDataOptions, IDataSet, PivotViewModule, FieldListService, ToolbarItems, PivotView, ToolbarService, ExcelExportService, PDFExportService, FlatLayoutService } from '@syncfusion/ej2-angular-pivotview';
import { GridSettings } from '@syncfusion/ej2-pivotview/src/pivotview/model/gridsettings';
import { Browser, enableRipple } from '@syncfusion/ej2-base';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SwitchModule, SwitchComponent } from '@syncfusion/ej2-angular-buttons';
import { generateFlatData } from './flatData';

enableRipple(false);

/**
 * Pivot Table Flat Layout Sample.
 */

@Component({
    selector: 'ej2-pivotview-container',
    styleUrls: ['flat-layout.css'],
    templateUrl: 'flat-layout.html',
    standalone: true,
    providers: [FieldListService, ToolbarService, ExcelExportService, PDFExportService, FlatLayoutService],
    imports: [PivotViewModule, SBActionDescriptionComponent, SBDescriptionComponent, SwitchModule]
})

export class FlatLayoutComponent implements OnInit {
    public dataSourceSettings: IDataOptions;
    public gridSettings: GridSettings;
    public toolbarOptions: ToolbarItems[];
    public flatSettings: Object = {
        allowSorting: true,
        enableVirtualization: true,
        aggregates: [{
            columns: [{ field: 'Amount', type: 'Sum', format: 'C0' }]
        }],
        totalsPosition: 'Bottom'
    };

    @ViewChild('pivotview')
    public pivotObj: PivotView;
    @ViewChild('layoutSwitch')
    public layoutSwitch: SwitchComponent;

    onChange(): void {
        const layout: string = this.layoutSwitch.checked ? 'Flat' : 'Compact';
        if (this.pivotObj.gridSettings.layout === layout) { return; }
        this.pivotObj.gridSettings.layout = layout as any;
        this.pivotObj.refresh();
    }

    onDataBound(): void {
        const isFlat: boolean = this.pivotObj.gridSettings.layout === ('Flat' as any);
        if (this.layoutSwitch && this.layoutSwitch.checked !== isFlat) {
            this.layoutSwitch.checked = isFlat;
        }
    }

    ngOnInit(): void {
        this.toolbarOptions = ['Layout', 'Export', 'GrandTotal', 'FieldList'] as ToolbarItems[];

        this.gridSettings = {
            columnWidth: Browser.isDevice ? 100 : 120,
            layout: 'Flat'
        } as any as GridSettings;

        const flatData: IDataSet[] = generateFlatData(5000);
        this.dataSourceSettings = {
            columns: [{ name: 'Year' }, { name: 'Quarter' }],
            rows: [{ name: 'Category', expandAll: true }, { name: 'Product', expandAll: true }, { name: 'Source' }],
            formatSettings: [{ name: 'Amount', format: 'C0' }],
            dataSource: flatData,
            expandAll: false,
            values: [{ name: 'Units', caption: 'Units Sold' },
            { name: 'Amount', caption: 'Sold Amount' }],
            filters: []
        };
    }
}
