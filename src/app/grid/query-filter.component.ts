import { Component, OnInit } from '@angular/core';
import {
    AdvancedFilterService,
    FilterService,
    GridModule,
    QueryFilterService,
    SortService,
    ToolbarService
} from '@syncfusion/ej2-angular-grids';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';
import { orderRecordsData } from './data';

@Component({
    selector: 'ej2-grid-query-filter',
    templateUrl: 'query-filter.html',
    providers: [
        FilterService,
        SortService,
        ToolbarService,
        QueryFilterService,
        AdvancedFilterService
    ],
    standalone: true,
    imports: [GridModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class QueryFilterComponent implements OnInit {
    public data: Object[];
    public filterSettings: Object;

    public ngOnInit(): void {
        this.data = orderRecordsData;
        this.filterSettings = { type: 'Excel' };
    }
}