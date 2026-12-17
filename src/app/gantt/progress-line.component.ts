import { Component, OnInit } from '@angular/core';
import { GanttModule, ProgressLineService, EditService, SelectionService } from '@syncfusion/ej2-angular-gantt';
import { progressLineData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttprogressline',
    templateUrl: 'progress-line.html',
    standalone: true,
    providers: [ProgressLineService, EditService, SelectionService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttProgressLineComponent implements OnInit {
    public data: object[];
    public taskSettings: object;
    public editSettings: object;
    public progressLine: object;
    public labelSettings: object;
    public columns: object[];
    public splitterSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;
    public ngOnInit(): void {
        this.data = progressLineData;
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            milestone: 'Milestone',
            dependency: 'Predecessor'
        };
        this.editSettings = {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true
        };
        this.progressLine = { statusDate: new Date('06/16/2026') };
        this.labelSettings = { taskLabel: '${Progress}%' };
        this.columns = [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 260 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' }
        ];
        this.splitterSettings = { columnIndex: 2 };
        this.projectStartDate = new Date('05/31/2026');
        this.projectEndDate = new Date('08/01/2026');
    }
}
