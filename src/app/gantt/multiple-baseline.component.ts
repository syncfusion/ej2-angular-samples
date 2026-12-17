import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { GanttComponent, GanttModule, SelectionService } from '@syncfusion/ej2-angular-gantt';
import { SwitchAllModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownButtonModule, MenuEventArgs } from '@syncfusion/ej2-angular-splitbuttons';
import { MultiSelectModule, CheckBoxSelectionService, MultiSelectChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { multipleBaselineData } from './data';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej2-ganttmultiplebaseline',
    templateUrl: 'multiple-baseline.html',
    styles: [`
        .multiple-baseline-toolbar {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 16px;
        }

        .multiple-baseline-toolbar label {
            margin-left: 4px;
        }
    `],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    providers: [SelectionService, CheckBoxSelectionService],
    imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent, SwitchAllModule, DropDownButtonModule, MultiSelectModule]
})
export class GanttMultipleBaselineComponent implements OnInit {
    @ViewChild('gantt')
    public ganttObj: GanttComponent;
    public data: object[];
    public taskSettings: object;
    public columns: object[];
    public splitterSettings: object;
    public projectStartDate: Date;
    public projectEndDate: Date;
    public baselineFields: string[] = ['1', '2', '3'];
    public setBaselineItems: object[] = [
        { text: 'Set baseline 1', id: 'set-baseline-1' },
        { text: 'Set baseline 2', id: 'set-baseline-2' },
        { text: 'Set baseline 3', id: 'set-baseline-3' }
    ];
    public showBaselineData: object[] = [
        { text: 'Show baseline 1', value: '1' },
        { text: 'Show baseline 2', value: '2' },
        { text: 'Show baseline 3', value: '3' }
    ];
    public showBaselineFields: object = { text: 'text', value: 'value' };
    public visibleBaselines: string[] = ['1', '2', '3'];

    public ngOnInit(): void {
        this.data = multipleBaselineData;
        this.taskSettings = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            baselineStartDate1: 'BaselineStartDate1',
            baselineEndDate1: 'BaselineEndDate1',
            baselineDuration1: 'BaselineDuration1',
            baselineStartDate2: 'BaselineStartDate2',
            baselineEndDate2: 'BaselineEndDate2',
            baselineDuration2: 'BaselineDuration2',
            baselineStartDate3: 'BaselineStartDate3',
            baselineEndDate3: 'BaselineEndDate3',
            baselineDuration3: 'BaselineDuration3',
            child: 'subtasks'
        };
        this.columns = [
            { field: 'TaskID', visible: false, width: 80 },
            { field: 'TaskName', headerText: 'Task Name', width: 250 },
            {
                headerText: 'Baseline 1', width: 400, textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate1', headerText: 'Baseline1 Start Date', width: 170 },
                    { field: 'BaselineEndDate1', headerText: 'Baseline1 End Date', width: 170 }
                ]
            },
            {
                headerText: 'Baseline 2', width: 400, textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate2', headerText: 'Baseline2 Start Date', width: 180 },
                    { field: 'BaselineEndDate2', headerText: 'Baseline2 End Date', width: 180 }
                ]
            },
            {
                headerText: 'Baseline 3', width: 400, textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate3', headerText: 'Baseline3 Start Date', width: 180 },
                    { field: 'BaselineEndDate3', headerText: 'Baseline3 End Date', width: 180 }
                ]
            },
            { field: 'Progress', headerText: 'Progress', width: 110 }
        ];
        this.splitterSettings = { columnIndex: 3 };
        this.projectStartDate = new Date('2026-03-01');
        this.projectEndDate = new Date('2026-04-15');
    }

    public setBaseline(args: MenuEventArgs): void {
        this.ganttObj.setBaseline(parseInt(args.item.id.replace('set-baseline-', ''), 10));
    }

    public showBaselineChange(args: MultiSelectChangeEventArgs): void {
        for (const field of this.baselineFields) {
            this.ganttObj.showBaseline('baseline' + field, (args.value as string[]).indexOf(field) !== -1);
        }
    }

    public renderBaselineChange(args: ChangeEventArgs): void {
        this.visibleBaselines = args.checked ? this.baselineFields.slice() : [];
        for (const field of this.baselineFields) {
            this.ganttObj.showBaseline('baseline' + field, args.checked);
        }
    }
}
