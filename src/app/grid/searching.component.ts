import { Component, OnInit, ViewChild } from '@angular/core';
import { ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { categoryData } from './data';
import { ToolbarService, SortService, GridModule, PageService, FilterService, GridComponent } from '@syncfusion/ej2-angular-grids';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';

@Component({
    selector: 'ej-gridsearch',
    templateUrl: 'searching.html',
    styleUrls: ['searching.style.css'],
    providers: [SortService, PageService, ToolbarService, FilterService],
    standalone: true,
    imports: [
        GridModule,
        DropDownListModule,
        SBActionDescriptionComponent,
        SBDescriptionComponent,
    ],
})
export class SearchComponent implements OnInit {
    public data: Object[];
    public pageSettings: Object;
    public toolbar: string[];
    public filterSettings: Object;
    public searchModes: Object[] = [
        { Id: 'Default', type: 'Default' },
        { Id: 'Immediate', type: 'Immediate' }
    ];
    public ddlfields: Object = { text: 'type', value: 'Id' };

    @ViewChild('grid')
    public grid: GridComponent;

    public ngOnInit(): void {
        this.data = categoryData;
        this.pageSettings = { pageCount: 5 };
        this.toolbar = ['Search'];
        this.filterSettings = { type: 'Excel' };
    }

    public onSearchModeChange(e: ChangeEventArgs): void {
        const mode = e.value as string;
        if (mode === 'Immediate') {
            this.grid.searchSettings = {
                ...this.grid.searchSettings,
                mode: 'Immediate',
                immediateModeDelay: 1500,
            };
        } else {
            this.grid.searchSettings = {
                ...this.grid.searchSettings,
                mode: 'Default'
            };
        }
    }
}
