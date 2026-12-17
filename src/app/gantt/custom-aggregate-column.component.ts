import { Component, OnInit, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, AggregateService, ToolbarService, PdfExportService, SortService, FilterService } from '@syncfusion/ej2-angular-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import { customAggregateData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttcustomaggregatecolumn',
    templateUrl: 'custom-aggregate-column.html',
    standalone: true,
    providers: [AggregateService, ToolbarService, PdfExportService, SortService, FilterService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent]
})
export class GanttCustomAggregateColumnComponent implements OnInit {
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
        this.data = customAggregateData;
        this.aggregates = [
            {
                showChildSummary: true,
                columns: [
                    {
                        field: 'PlannedBudget',
                        columnName: 'PlannedBudget',
                        type: 'Sum',
                        format: 'C0',
                        footerTemplate: 'Planned: $${Sum}'
                    },
                    {
                        field: 'ActualCost',
                        columnName: 'ActualCost',
                        type: 'Sum',
                        format: 'C0',
                        footerTemplate: 'Actual: $${Sum}'
                    }
                ]
            },
            {
                showChildSummary: true,
                columns: [
                    {
                        field: 'ActualCost',
                        columnName: 'ActualCost',
                        type: 'Custom',
                        customAggregate: this.budgetUtilizationAggregate,
                        footerTemplate: 'Utilization: ${Custom}%'
                    }
                ]
            }
        ];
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
            { field: 'PlannedBudget', headerText: 'Planned Budget', format: 'C0', width: 170 },
            { field: 'ActualCost', headerText: 'Actual Cost', format: 'C0', width: 170 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ];
        this.splitterSettings = { columnIndex: 4 };
        this.labelSettings = { taskLabel: 'Progress', rightLabel: 'TaskName' };
        this.projectStartDate = new Date('12/30/2025');
        this.projectEndDate = new Date('05/30/2026');
    }

    public toolbarClick(args: ClickEventArgs): void {
        if (args.item.id === 'CustomAggregateColumn_pdfexport') {
            this.ganttObj.pdfExport();
        }
    }

    public budgetUtilizationAggregate(data: any): string {
        const records: any[] = data.result || data;
        let plannedBudget: number = 0;
        let actualCost: number = 0;
        for (let i: number = 0; i < records.length; i++) {
            if (records[i].isSummaryRow) {
                continue;
            }
            plannedBudget += records[i].PlannedBudget || 0;
            actualCost += records[i].ActualCost || 0;
        }
        return plannedBudget > 0 ? ((actualCost / plannedBudget) * 100).toFixed(1) : '0.0';
    }
}
