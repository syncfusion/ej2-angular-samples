import { Component, OnInit } from '@angular/core';
import { GanttModule } from '@syncfusion/ej2-angular-gantt';
import { rollupTaskData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttrolluptask',
    templateUrl: 'rollup-task.html',
    standalone: true,
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttRollupTaskComponent implements OnInit {
    public data: object[];
    public taskSettings: object;
    public columns: object[];
    public splitterSettings: object;
    public labelSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;
    public ngOnInit(): void {
        this.data = rollupTaskData;
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            dependency: 'Predecessor',
            progress: 'Progress',
            milestone: 'Milestone',
            isRollup: 'isRollup',
            expandState: 'isExpanded'
        };
        this.columns = [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 250 },
            { field: 'isRollup', headerText: 'Rollup', width: 80 },
            { field: 'StartDate' },
            { field: 'Duration' }
        ];
        this.splitterSettings = { columnIndex: 3 };
        this.labelSettings = { taskLabel: '${Progress}%', rightLabel: 'TaskName' };
        this.projectStartDate = new Date('03/01/2026');
        this.projectEndDate = new Date('03/31/2026');
    }
}
