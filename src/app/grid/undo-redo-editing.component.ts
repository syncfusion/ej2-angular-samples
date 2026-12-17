import { Component, OnInit, ViewChild } from '@angular/core';
import { GridModule, GridComponent, EditService, ToolbarService, PageService, FilterService, SortService } from '@syncfusion/ej2-angular-grids';
import { shipmentDetails } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-grid-undo-redo-editing',
    templateUrl: 'undo-redo-editing.html',
    providers: [EditService, ToolbarService, PageService, FilterService, SortService],
    standalone: true,
    imports: [SBActionDescriptionComponent, GridModule, SBDescriptionComponent]
})
export class UndoRedoEditingComponent implements OnInit {
    @ViewChild('grid')
    public grid: GridComponent;
    public data: Object[] = [];
    public editSettings: Object;
    public toolbar: string[];
    public filterSettings: Object;

    public ngOnInit(): void {
        this.data = shipmentDetails;
        this.editSettings = { allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Cell', enableUndoRedo: true };
        this.toolbar = ['Add', 'Delete', 'Update', 'Cancel', 'Undo', 'Redo'];
        this.filterSettings = { type: 'CheckBox' };
    }
}
