import { Component, OnInit, ViewChild } from '@angular/core';
import { FilterService, FilterSettingsModel, GridComponent, GridModule, SelectionService, SelectionSettingsModel, PageService, SortService, StatusBarService, StatusBarSettingsModel } from '@syncfusion/ej2-angular-grids';
import { bookingData } from './data';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';

@Component({
    selector: 'ej2-grid-status-bar',
    templateUrl: 'status-bar.html',
    providers: [FilterService, SelectionService, SortService, PageService, StatusBarService],
    standalone: true,
    imports: [GridModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class StatusBarComponent implements OnInit {
    public data?: Object[];
    public allowSelection?: boolean;
    public allowFiltering?: boolean;
    public allowSorting?: boolean;
    public selectionSettings?: SelectionSettingsModel;
    public statusBarSettings?: StatusBarSettingsModel;
    public filterSettings?: FilterSettingsModel;
    public pageSettings: Object;
    private isInitial: boolean = true;

    @ViewChild('grid')
    public grid?: GridComponent;

    public ngOnInit(): void {
        this.data = bookingData;
        this.allowSelection = true;
        this.allowFiltering = true;
        this.pageSettings = {pageSize: 50};
        this.allowSorting = true;
        this.filterSettings = {
            type: 'Excel',
            columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
        };
        this.selectionSettings = { type: 'Multiple', mode: 'Row', checkboxOnly: true };
        this.statusBarSettings = {
            items: [
                { key: 'totalRows', type: 'TotalRowCount' },
                { key: 'filteredRows', type: 'FilteredRowCount', position: 'Right' },
                { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
            ]
        };
    }

    public dataBound(): void {
        if (this.isInitial && this.grid) {
            this.grid.selectRows([0, 2, 5]);
            this.isInitial = false;
        }
    }
}