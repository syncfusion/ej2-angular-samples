import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { GridModule, GridComponent, SortService, FilterService, GroupService, ReorderService, EditService, AggregateService, ToolbarService, ColumnChooserService, SideBarService } from '@syncfusion/ej2-angular-grids';
import { salesOrderData, salesOrderRegions, SalesOrder } from './sidebar-toolpanel-data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-grid-sidebar-toolpanel',
    templateUrl: 'sidebar-toolpanel.html',
    styleUrls: ['sidebar-toolpanel.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [SortService, FilterService, GroupService, ReorderService, EditService, AggregateService, ToolbarService, ColumnChooserService, SideBarService],
    standalone: true,
    imports: [SBActionDescriptionComponent, GridModule, SBDescriptionComponent]
})
export class SidebarToolpanelComponent implements OnInit {
    @ViewChild('grid')
    public grid: GridComponent;
    public data: SalesOrder[] = [];
    public filterSettings: Object;
    public editSettings: Object;
    public toolPanelSettings: Object;
    public toolbar: string[];
    public amountRules: Object = { required: true, min: 0 };
    public requiredRule: Object = { required: true };
    public columnChooserSettings: Object;

    public ngOnInit(): void {
        this.data = salesOrderData.map((r: SalesOrder) => ({ ...r }));
        this.filterSettings = { type: 'CheckBox' };
        this.editSettings = { allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Normal' };
        this.toolbar = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];
        this.toolPanelSettings = {
            toolPanels: [
                'Columns', 'Filters', 'Edit',
                { id: 'summary', type: 'Custom', headerText: 'Summary', tooltip: 'Sales summary', template: () => this.summaryTemplate() }
            ]
        };
        this.columnChooserSettings = { mode: 'Immediate', allowReordering: true };
    }

    // Builds the content of the Custom tool panel from the sales data (static, trusted values only).
    private summaryTemplate(): string {
        const revenue: number = this.data.reduce((sum: number, r: SalesOrder) => sum + r.Amount, 0);
        const rows: string = salesOrderRegions.map((region: string) => {
            const total: number = this.data.filter((r: SalesOrder) => r.Region === region)
                .reduce((sum: number, r: SalesOrder) => sum + r.Amount, 0);
            return '<li><span>' + region + '</span><b>$' + total.toFixed(2) + '</b></li>';
        }).join('');
        return '<div class="toolpanel-summary">' +
            '<h4>Sales summary</h4>' +
            '<div class="summary-card"><span>Total orders</span><b>' + this.data.length + '</b></div>' +
            '<div class="summary-card"><span>Total revenue</span><b>$' + revenue.toFixed(2) + '</b></div>' +
            '<h4>Revenue by region</h4>' +
            '<ul>' + rows + '</ul></div>';
    }
}
