import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import {
  ScheduleComponent, EventSettingsModel, GroupModel, View, TimeScaleModel, EventRenderedArgs,
  TimelineViewsService, ResizeService, DragAndDropService, ScheduleModule
} from '@syncfusion/ej2-angular-schedule';
import { ChangeEventArgs, DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

/** Resource row. EventColor reaches the appointment through the colorField of the resource. */
interface ResourceRow {
  id: number;
  name: string;
  EventColor: string;
  StyleColor: string;
}

/** Available event styles. */
const EVENT_STYLES: string[] = [
  'filled', 'bordered', 'traced', 'outlined', 'tonal',
  'indented', 'rounded', 'line', 'dashed'
];

/** Resource rows. EventColor is bound through colorField. */
const RESOURCES: ResourceRow[] = [
  { id: 1, name: 'Angelo', EventColor: '#f44336', StyleColor: 'red' },
  { id: 2, name: 'Celia', EventColor: '#2196F3', StyleColor: 'blue' },
  { id: 3, name: 'Dan', EventColor: '#4CAF50', StyleColor: 'green' },
  { id: 4, name: 'Emilia', EventColor: '#FF9800', StyleColor: 'orange' },
  { id: 5, name: 'Gloria', EventColor: '#9C27B0', StyleColor: 'purple' },
  { id: 6, name: 'Hitesh', EventColor: '#009688', StyleColor: 'teal' }
];

const today: Date = new Date();
const at: (hour: number, minute?: number) => Date = (hour: number, minute: number = 0): Date =>
  new Date(today.getFullYear(), today.getMonth(), today.getDate(), hour, minute);

const EVENTS: Record<string, any>[] = [
  { Id: 1, Subject: 'Kick-off', StartTime: at(8), EndTime: at(10), ResourceId: 1 },
  { Id: 2, Subject: 'Design review', StartTime: at(11), EndTime: at(13), ResourceId: 1 },
  { Id: 3, Subject: 'Sprint planning', StartTime: at(9), EndTime: at(11, 30), ResourceId: 2 },
  { Id: 4, Subject: 'Client call', StartTime: at(13), EndTime: at(14, 30), ResourceId: 2 },
  { Id: 5, Subject: 'Workshop', StartTime: at(8, 30), EndTime: at(12), ResourceId: 3 },
  { Id: 6, Subject: 'Retro', StartTime: at(14), EndTime: at(16), ResourceId: 3 },
  { Id: 7, Subject: 'Onboarding', StartTime: at(10), EndTime: at(12), ResourceId: 4 },
  { Id: 8, Subject: 'QA session', StartTime: at(13), EndTime: at(15), ResourceId: 4 },
  { Id: 9, Subject: 'Support', StartTime: at(9), EndTime: at(12), ResourceId: 5 },
  { Id: 10, Subject: 'Release prep', StartTime: at(15), EndTime: at(17), ResourceId: 5 },
  { Id: 11, Subject: 'Demo', StartTime: at(10, 30), EndTime: at(12), ResourceId: 6 },
  { Id: 12, Subject: 'Planning', StartTime: at(14), EndTime: at(16, 30), ResourceId: 6 }
];

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'control-content',
  templateUrl: 'event-styles.html',
  styleUrls: ['event-styles.style.css'],
  encapsulation: ViewEncapsulation.None,
  providers: [TimelineViewsService, ResizeService, DragAndDropService],
  standalone: true,
  imports: [ScheduleModule, DropDownListModule, SBActionDescriptionComponent, SBDescriptionComponent]
})

export class EventStylesComponent {
  @ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;

  public selectedDate: Date = new Date();
  public currentView: View = 'TimelineDay';
  public startHour: string = '07:00';
  public endHour: string = '19:00';
  public timeScale: TimeScaleModel = { enable: true, interval: 60, slotCount: 2 };
  public group: GroupModel = { resources: ['Resources'] };
  public resources: ResourceRow[] = RESOURCES;
  public styles: Record<string, any>[] = EVENT_STYLES.map(
    (style: string) => ({ text: style.charAt(0).toUpperCase() + style.slice(1), value: style })
  );
  public fields: Record<string, any> = { text: 'text', value: 'value' };
  public eventStyle: string = 'bordered';
  public eventSettings: EventSettingsModel = {
    dataSource: EVENTS,
    fields: {
      id: 'Id',
      subject: { name: 'Subject' },
      startTime: { name: 'StartTime' },
      endTime: { name: 'EndTime' }
    }
  };

  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = ['event-styles.style.css'];
  }

  public onStyleChange(args: ChangeEventArgs): void {
    this.eventStyle = args.value as string;
    this.scheduleObj.refreshEvents();
  }

  public onEventRendered(args: EventRenderedArgs): void {
    const eventData: Record<string, any> = args.data as Record<string, any>;
    const resource: ResourceRow | undefined = this.resources.find(
      (item: ResourceRow) => item.id === eventData.ResourceId
    );
    const color: string = (resource?.StyleColor ?? 'blue') as string;

    args.element.className = args.element.className
      .split(' ')
      .filter(
        (className: string) =>
          !className.startsWith('ev-style-') &&
          !className.startsWith('ev-color-')
      )
      .join(' ');

    args.element.classList.add(
      'ev-style-' + this.eventStyle,
      'ev-color-' + color
    );

    // Provides a 2px visual gap between adjacent timeline appointments.
    const appointmentWidth: number = parseFloat(args.element.style.width);
    if (!isNaN(appointmentWidth) && appointmentWidth > 2) {
        args.element.style.width = (appointmentWidth - 2) + 'px';
    }
  }
}
