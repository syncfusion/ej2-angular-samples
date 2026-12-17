import { Component, OnInit, ViewChild } from '@angular/core';
import { ContextMenuService, DayMarkersService, EditService, GanttComponent, GanttModule, SelectionService, ToolbarService } from '@syncfusion/ej2-angular-gantt';
import { splitTasksData } from './data';
import { SwitchAllModule, ChangeEventArgs } from '@syncfusion/ej2-angular-buttons';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
@Component({
  selector: 'ej2-ganttsplittasks',
  templateUrl: 'split-tasks.html',
  standalone: true,
  providers: [EditService, SelectionService, ToolbarService, DayMarkersService, ContextMenuService],
  imports: [SBActionDescriptionComponent, GanttModule, SBDescriptionComponent, SwitchAllModule]
})

export class GanttSplitTasksComponent implements OnInit {
  @ViewChild('splittasks')
  public ganttObj: GanttComponent;
  public data: object[];
  public tooltipSettings: object;
  public taskSettings: object;
  public splitterSettings: object;
  public columns: object[];
  public editSettings: object;
  public toolbar: any;
  public labelSettings: object;
  public projectStartDate: Date;
  public projectEndDate: Date;
  public ngOnInit(): void {
    this.data = splitTasksData;
    this.taskSettings = {
      id: 'TaskID',
      name: 'TaskName',
      startDate: 'StartDate',
      endDate: 'EndDate',
      duration: 'Duration',
      progress: 'Progress',
      dependency: 'Predecessor',
      child: 'subtasks',
      segments: 'Segments'
    };
    this.tooltipSettings = {
      showTooltip: true,
      showSegmentTooltip: true
    };
    this.editSettings = {
      allowAdding: true,
      allowEditing: true,
      allowDeleting: true,
      allowTaskbarEditing: true,
      showDeleteConfirmDialog: true
    };
    this.columns = [
      { field: 'TaskID', width: 80 },
      { field: 'TaskName', headerText: 'Job Name', width: '250', clipMode: 'EllipsisWithTooltip' },
      { field: 'StartDate' },
      { field: 'EndDate' },
      { field: 'Duration' },
      { field: 'Progress' },
      { field: 'Predecessor' }
    ];
    this.toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
    this.splitterSettings = {
      columnIndex: 3
    };
    this.labelSettings = {
      leftLabel: 'TaskName',
      taskLabel: '${Progress}%'
    };
    this.projectStartDate = new Date('01/29/2025');
    this.projectEndDate = new Date('04/20/2025');
  }

  public segmentTooltipChange(args: ChangeEventArgs): void {
    this.ganttObj.tooltipSettings.showSegmentTooltip = args.checked;
  }
}
