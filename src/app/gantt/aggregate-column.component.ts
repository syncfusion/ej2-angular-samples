import { Component, OnInit, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, AggregateService, ToolbarService, PdfExportService, SortService, FilterService } from '@syncfusion/ej2-angular-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import { defaultAggregateData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttaggregatecolumn',
    templateUrl: 'aggregate-column.html',
    standalone: true,
    providers: [AggregateService, ToolbarService, PdfExportService, SortService, FilterService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttAggregateColumnComponent implements OnInit {
    @ViewChild('gantt')
    public ganttObj: GanttComponent;
    public data: object[];
    public taskSettings: object;
    public toolbar: string[];
    public aggregates: object[];
    public columns: object[];
    public splitterSettings: object;
    public labelSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;

    public ngOnInit(): void {
        this.data = defaultAggregateData;
        this.aggregates = [{
            showChildSummary: true,
            columns: [{
                type: 'Max',
                field: 'Cost',
                columnName: 'Cost',
                format: 'C0',
                footerTemplate: 'Maximum Cost: ${Max}'
            }]
        }];
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor'
        };
        this.toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'];
        this.columns = [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 240 },
            { field: 'Cost', type: 'number', width: 170 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ];
        this.splitterSettings = { columnIndex: 3 };
        this.labelSettings = { taskLabel: 'Progress', rightLabel: 'TaskName' };
        this.projectStartDate = new Date('12/30/2025');
        this.projectEndDate = new Date('05/30/2026');
    }

    public toolbarClick(args: ClickEventArgs): void {
        if (args.item.id === 'AggregateColumn_pdfexport') {
            this.ganttObj.pdfExport();
        }
    }
}
