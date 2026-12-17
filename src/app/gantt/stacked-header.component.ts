import { Component, OnInit } from '@angular/core';
import { GanttModule, SelectionService } from '@syncfusion/ej2-angular-gantt';
import { stackedHeaderData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttstackedheader',
    templateUrl: 'stacked-header.html',
    standalone: true,
    providers: [SelectionService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttStackedHeaderComponent implements OnInit {
    public data: object[];
    public taskSettings: object;
    public columns: object[];
    public splitterSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;
    public ngOnInit(): void {
        this.data = stackedHeaderData;
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            baselineStartDate: 'BaselineStartDate',
            baselineEndDate: 'BaselineEndDate',
            baselineDuration: 'BaselineDuration',
            child: 'subtasks'
        };
        this.columns = [
            {
                headerText: 'Task Information', width: 450, textAlign: 'Center',
                columns: [
                    { field: 'TaskID', headerText: 'Task ID', width: 80 },
                    { field: 'TaskName', headerText: 'Task Name', width: 250 }
                ]
            },
            {
                headerText: 'Schedule Date', width: 240, textAlign: 'Center',
                columns: [
                    { field: 'StartDate', headerText: 'Start Date', width: 120 },
                    { field: 'EndDate', headerText: 'End Date', width: 120 }
                ]
            },
            {
                headerText: 'Baseline', width: 300, textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate', headerText: 'Start Date', width: 150 },
                    { field: 'BaselineEndDate', headerText: 'End Date', width: 150 }
                ]
            },
            { field: 'Progress', headerText: 'Progress', width: 110 }
        ];
        this.splitterSettings = { columnIndex: 4 };
        this.projectStartDate = new Date('01/04/2026');
        this.projectEndDate = new Date('03/15/2026');
    }
}
