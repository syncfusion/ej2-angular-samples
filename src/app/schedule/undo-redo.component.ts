import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { extend } from '@syncfusion/ej2-base';
import {
  ActionEventArgs,
  DayService,
  DragAndDropService,
  EventRenderedArgs,
  EventSettingsModel,
  ResizeService,
  ScheduleComponent,
  ScheduleModule,
  TimelineMonthService,
  TimelineViewsService,
  UndoRedo,
  View,
  WeekService,
} from '@syncfusion/ej2-angular-schedule';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

ScheduleComponent.Inject(UndoRedo);
@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'undo-redo.html',
    providers: [DayService, WeekService, TimelineViewsService, TimelineMonthService, ResizeService, DragAndDropService],
    encapsulation: ViewEncapsulation.None,
    styles: [`
    .undo-redo-toolbar-container {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        padding: 12px 18px;
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        gap: 12px;
    }
    #scheduleUndoRedo .undo-redo-action-group {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    #scheduleUndoRedo .undo-redo-separator {
        width: 1px;
        height: 24px;
        background-color: #e5e7eb;
        margin: 0 6px;
    }
    #scheduleUndoRedo .undo-redo-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-weight: 500;
        font-size: 13px;
        padding: 6px 14px;
        transition: all 0.2s ease;
        position: relative;
    }
    #scheduleUndoRedo .undo-redo-btn:disabled {
        cursor: not-allowed;
    }
    #scheduleUndoRedo .e-btn.e-flat {
        border-color: #e5e7eb;
    }
    .fluent-dark .undo-redo-toolbar-container,
    .bootstrap5-dark .undo-redo-toolbar-container,
    .bootstrap5\\.3-dark .undo-redo-toolbar-container,
    .tailwind-dark .undo-redo-toolbar-container,
    .tailwind3-dark .undo-redo-toolbar-container,
    .material-dark .undo-redo-toolbar-container,
    .material3-dark .undo-redo-toolbar-container,
    .fluent2-dark .undo-redo-toolbar-container {
        background: #1f2937;
        border-color: #374151;
    }
    .highcontrast .undo-redo-toolbar-container,
    .fluent2-highcontrast .undo-redo-toolbar-container {
        background: #000;
        border-color: #fff;
    }
    .fluent-dark #scheduleUndoRedo .undo-redo-separator,
    .bootstrap5-dark #scheduleUndoRedo .undo-redo-separator,
    .bootstrap5\\.3-dark #scheduleUndoRedo .undo-redo-separator,
    .tailwind-dark #scheduleUndoRedo .undo-redo-separator,
    .tailwind3-dark #scheduleUndoRedo .undo-redo-separator,
    .material-dark #scheduleUndoRedo .undo-redo-separator,
    .material3-dark #scheduleUndoRedo .undo-redo-separator,
    .fluent2-dark #scheduleUndoRedo .undo-redo-separator {
        background-color: #374151;
    }
    .highcontrast #scheduleUndoRedo .undo-redo-separator,
    .fluent2-highcontrast #scheduleUndoRedo .undo-redo-separator {
        background-color: #fff;
    }
    .fluent-dark #scheduleUndoRedo .e-btn.e-flat,
    .bootstrap5-dark #scheduleUndoRedo .e-btn.e-flat,
    .bootstrap5\\.3-dark #scheduleUndoRedo .e-btn.e-flat,
    .tailwind-dark #scheduleUndoRedo .e-btn.e-flat,
    .tailwind3-dark #scheduleUndoRedo .e-btn.e-flat,
    .material-dark #scheduleUndoRedo .e-btn.e-flat,
    .material3-dark #scheduleUndoRedo .e-btn.e-flat,
    .fluent2-dark #scheduleUndoRedo .e-btn.e-flat {
        border-color: #374151;
    }
    .highcontrast #scheduleUndoRedo .e-btn.e-flat,
    .fluent2-highcontrast #scheduleUndoRedo .e-btn.e-flat {
        border-color: #fff;
    }
    `],
    standalone: true,
    imports: [ScheduleModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class UndoRedoComponent {
  @ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;

  public undoCount: number = 0;
  public redoCount: number = 0;
  public views: View[] = ['Day', 'Week', 'TimelineWeek', 'TimelineMonth'];
  public undoRedoSettings: Record<string, any> = { enable: true, historyLimit: 50 };
  public selectedDate: Date = this.getWeekMonday();
  public eventSettings: EventSettingsModel;

  constructor() {
    this.eventSettings = { dataSource: extend([], this.getData(), null, true) as Record<string, any>[] };
  }

  private getWeekMonday(): Date {
    const today: Date = new Date();
    const day: number = today.getDay();
    const monday: Date = new Date(today);
    monday.setDate(today.getDate() + (day === 0 ? -6 : 1 - day));
    monday.setHours(0, 0, 0, 0);
    return monday;
  }

  private getDate(dayOffset: number, hour: number, minute: number): Date {
    const date: Date = new Date(this.selectedDate);
    date.setDate(this.selectedDate.getDate() + dayOffset);
    date.setHours(hour, minute, 0, 0);
    return date;
  }

  private getData(): Record<string, any>[] {
    return [
      { Id: 1, Subject: 'Sprint Planning Meeting', StartTime: this.getDate(0, 9, 0), EndTime: this.getDate(0, 10, 30), CategoryColor: '#1aaa55', Description: 'Plan sprint backlog and assign sprint goals to the dev team.' },
      { Id: 2, Subject: 'Architecture & Code Review', StartTime: this.getDate(0, 11, 30), EndTime: this.getDate(0, 13, 0), CategoryColor: '#357cd2', Description: 'Review pull requests and discuss module decoupling strategy.' },
      { Id: 3, Subject: 'Customer Discussion - Enterprise Sync', StartTime: this.getDate(1, 10, 0), EndTime: this.getDate(1, 11, 30), CategoryColor: '#7fa900', Description: 'Present upcoming calendar synchronization milestones.' },
      { Id: 4, Subject: 'Release Validation & Testing', StartTime: this.getDate(1, 13, 30), EndTime: this.getDate(1, 15, 0), CategoryColor: '#ea7a57', Description: 'Validate release candidate build against regression suites.' },
      { Id: 5, Subject: 'UI/UX Design Alignment', StartTime: this.getDate(2, 9, 30), EndTime: this.getDate(2, 11, 0), CategoryColor: '#00bdae', Description: 'Align on toolbar styling and history manager feedback.' },
      { Id: 6, Subject: 'Tech Stack Synchronization', StartTime: this.getDate(2, 11, 30), EndTime: this.getDate(2, 13, 0), CategoryColor: '#f57f17', Description: 'Review dependency updates and pipeline optimizations.' },
      { Id: 7, Subject: 'Database Migration Strategy', StartTime: this.getDate(4, 10, 0), EndTime: this.getDate(4, 12, 0), CategoryColor: '#8e24aa', Description: 'Review schema migration scripts for customer deployment.' },
      { Id: 8, Subject: 'Product Roadmap Discussion', StartTime: this.getDate(5, 11, 0), EndTime: this.getDate(5, 12, 30), CategoryColor: '#357cd2', Description: 'Review upcoming quarterly goals and deliverables.' }
    ];
  }

  public onEventRendered(args: EventRenderedArgs): void {
    const color: string = args.data.CategoryColor as string;
    if (color) {
      args.element.style.backgroundColor = color;
    }
  }

  public onActionComplete(args: ActionEventArgs): void {
    if (['eventCreated', 'eventChanged', 'eventRemoved', 'undoAction', 'redoAction'].indexOf(args.requestType) > -1) {
      this.updateToolbarState();
    }
  }

  public onUndo(): void {
    this.scheduleObj.undo();
  }

  public onRedo(): void {
    this.scheduleObj.redo();
  }

  public onClear(): void {
    this.scheduleObj.clearUndoRedoHistory();
    this.updateToolbarState();
  }

  private updateToolbarState(): void {
    const history: any = this.scheduleObj.getUndoRedoHistory();
    this.undoCount = history && history.undoStack ? history.undoStack.length : 0;
    this.redoCount = history && history.redoStack ? history.redoStack.length : 0;
  }
}
