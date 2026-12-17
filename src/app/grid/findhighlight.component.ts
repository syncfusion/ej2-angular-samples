import { Component, OnInit } from '@angular/core';
import { GridModule, ToolbarService, FindService, SortService } from '@syncfusion/ej2-angular-grids';
import { projectData } from './data';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';

@Component({
    selector: 'ej-gridfindhighlight',
    templateUrl: 'findhighlight.html',
    providers: [ToolbarService, FindService, SortService],
    standalone: true,
    imports: [GridModule, SBActionDescriptionComponent, SBDescriptionComponent],
})
export class FindHighlightComponent implements OnInit {
    public data: Object[];
    public toolbar: string[];
    public findSettings: Object;

    public ngOnInit(): void {
        this.data = projectData;
        this.toolbar = ['Find'];
        this.findSettings = { key: 'Design', caseSensitive: false };
    }
}
