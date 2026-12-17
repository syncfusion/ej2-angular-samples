import { Component, OnInit } from '@angular/core';
import { GanttModule, SCurveService } from '@syncfusion/ej2-angular-gantt';
import { sCurveData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttscurve',
    templateUrl: 'scurve.html',
    standalone: true,
    providers: [SCurveService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttSCurveComponent implements OnInit {
    public data: object[];
    public taskSettings: object;
    public sCurveSettings: object;
    public columns: object[];
    public splitterSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;
    public ngOnInit(): void {
        this.data = sCurveData;
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            child: 'subtasks'
        };
        this.sCurveSettings = {
            visible: true,
            dataSet: [
                { field: 'Progress' },
                { field: 'Duration' }
            ]
        };
        this.columns = [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 250 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' }
        ];
        this.splitterSettings = { columnIndex: 2 };
        this.projectStartDate = new Date('10/04/2026');
        this.projectEndDate = new Date('01/09/2027');
    }
}
