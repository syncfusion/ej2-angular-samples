import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { FilterService, GridComponent, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
import { ticketdata } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej-grid-prevent-deselection',
    templateUrl: 'prevent-deselection.html',
    styleUrls: ['prevent-deselection.style.css'],
    providers: [SelectionService, SortService, FilterService],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [GridModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class PreventDeselectionComponent implements OnInit {
    @ViewChild(GridComponent)
    public grid: GridComponent;
    public data: Object[];
    public selectionSettings: Object;
    public filterSettings: Object;
    private initialSelectionApplied: boolean = false;

    public ngOnInit(): void {
        this.data = ticketdata;
        this.selectionSettings = { type: 'Multiple' };
        this.filterSettings = { type: 'Excel' };
    }

    public onDataBound(): void {
        if (!this.initialSelectionApplied) {
            const initialSelectedRows: number[] = [];
            this.data.forEach((data: Object, index: number) => {
                if (this.isRowNonDeselectable(data)) {
                    initialSelectedRows.push(index);
                }
            });
            this.grid.selectRows(initialSelectedRows);
            this.initialSelectionApplied = true;
        }
    }

    public isRowNonDeselectable(data: Object): boolean {
        return (<{ Priority?: string }>data).Priority === 'Urgent';
    }
}
