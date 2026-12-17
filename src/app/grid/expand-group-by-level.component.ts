import { Component, OnInit } from '@angular/core';
import { GridModule, GroupService, SortService, FilterService, PageService } from '@syncfusion/ej2-angular-grids';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';
import { bankingPortfolioData } from './data';

@Component({
    selector: 'ej-grid-expand-group-by-level',
    templateUrl: 'expand-group-by-level.html',
    standalone: true,
    imports: [GridModule, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [SortService, GroupService, FilterService, PageService]
})
export class ExpandGroupByLevelComponent implements OnInit {
    public data: Object[];
    public groupOptions: Object;
    public filterSettings: Object;
    public pageSettings: Object;

    ngOnInit(): void {
        this.data = bankingPortfolioData;
        this.groupOptions = { defaultExpanded: 1, columns: ['state', 'portfolioType'] };
        this.filterSettings = { type: 'CheckBox' };
        this.pageSettings = { pageSize: 20 };
    }
}
