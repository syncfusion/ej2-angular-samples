import { Component, OnInit } from '@angular/core';
import { GanttModule, EditService, InactiveTaskService } from '@syncfusion/ej2-angular-gantt';
import { inActiveTaskData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttinactivetask',
    templateUrl: 'inactive-task.html',
    standalone: true,
    providers: [EditService, InactiveTaskService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttInactiveTaskComponent implements OnInit {
    public data: object[];
    public taskSettings: object;
    public editSettings: object;
    public columns: object[];
    public splitterSettings: object;
    public labelSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;
    public ngOnInit(): void {
        this.data = inActiveTaskData;
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentId',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            inactiveState: 'inActive'
        };
        this.editSettings = { allowEditing: true, allowAdding: true };
        this.columns = [
            { field: 'TaskID', visible: false, width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 240 },
            { field: 'inActive', headerText: 'Inactive Task', width: 130 },
            { field: 'StartDate' },
            { field: 'EndDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' }
        ];
        this.splitterSettings = { columnIndex: 2 };
        this.labelSettings = { rightLabel: 'TaskName' };
        this.projectStartDate = new Date('03/30/2025');
        this.projectEndDate = new Date('05/04/2025');
    }
}
