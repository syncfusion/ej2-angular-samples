import { Component, ViewChild, Inject, ViewEncapsulation } from '@angular/core';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ScheduleComponent, EventSettingsModel, GroupModel, ResourceDetails, View, MonthService, TimelineMonthService, ResizeService, DragAndDropService, ScheduleModule } from '@syncfusion/ej2-angular-schedule';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'event-placement.html',
    styleUrls: ['event-placement.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [MonthService, TimelineMonthService, ResizeService, DragAndDropService],
    standalone: true,
    imports: [ScheduleModule, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class EventPlacementComponent {
  @ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;
  public selectedDate: Date = new Date();
  public currentView: View = 'TimelineMonth';
  public resourceDataSource: Record<string, any>[] = [
    { text: 'Nancy', id: 1, color: '#df5286', designation: 'Product manager' },
    { text: 'Robert', id: 2, color: '#ea7a57', designation: 'Software engineer' },
    { text: 'Laura', id: 3, color: '#865fcf', designation: 'Designer' },
    { text: 'Margaret', id: 4, color: '#1aaa55', designation: 'Content analyst' },
    { text: 'Alice', id: 5, color: '#5978ee', designation: 'Support engineer' }
  ];
  public group: GroupModel = { resources: ['Owners'] };
  public allowMultiple = true;
  private subjects: string[] = [
    'Client review', 'Design workshop', 'Sprint planning', 'Status call',
    'Demo rehearsal', 'Code review', 'Hiring interview', 'Budget sync',
    'Onboarding', 'Release check', 'Team sync', 'Product walkthrough'
  ];
  public eventSettings: EventSettingsModel = {
    dataSource: this.generateEventData(this.selectedDate),
    placement: 'Exact',
    enableTooltip: true
  };

  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = ['event-placement.style.css'];
  }

  private generateEventData(today: Date): Record<string, any>[] {
    const year: number = today.getFullYear();
    const month: number = today.getMonth();
    const daysInMonth: number = new Date(year, month + 1, 0).getDate();
    const events: Record<string, any>[] = [];
    let id: number = 1;
    const addEvent = (
      resourceId: number, subjectIndex: number, startDay: number, startHour: number, startMinute: number,
      endDay: number, endHour: number, endMinute: number, isAllDay: boolean
    ): void => {
      events.push({
        Id: id++,
        Subject: this.subjects[subjectIndex % this.subjects.length],
        StartTime: new Date(year, month, startDay, isAllDay ? 0 : startHour, isAllDay ? 0 : startMinute),
        EndTime: new Date(year, month, endDay, isAllDay ? 0 : endHour, isAllDay ? 0 : endMinute),
        IsAllDay: isAllDay,
        OwnerId: resourceId
      });
    };
    const eventTemplates: (number | boolean)[][] = [
      [2, 0, 1, 0, true],
      [5, 10, 1, 11, false],
      [8, 9, 2, 13, false],
      [13, 7, 1, 19, false],
      [18, 9, 2, 17, false]
    ];
    const dayJumps: number[] = [11, 13, 15];

    this.resourceDataSource.forEach((resource: Record<string, any>, resourceIndex: number) => {
      eventTemplates.forEach((template: (number | boolean)[], index: number) => {
        let day: number = template[0] as number + (resourceIndex * 2);
        while (day <= daysInMonth) {
          if (day + (template[2] as number) <= daysInMonth) {
            addEvent(resource.id, day + resourceIndex + index, day, template[1] as number, 0,
              day + (template[2] as number), template[3] as number, 0, template[4] as boolean);
          }
          day += dayJumps[(day + resourceIndex) % 3];
        }
      });

      if (resource.id === 2 || resource.id === 4) {
        const specialDay: number = 7 + (resourceIndex * 4);
        if (specialDay + 1 <= daysInMonth) {
          addEvent(resource.id, specialDay, specialDay, 14, 0, specialDay + 1, 18, 0, false);
        }
      }

      if (resource.id === 1 || resource.id === 5) {
        const shortDay: number = 10 + (resourceIndex * 3);
        if (shortDay + 2 <= daysInMonth) {
          addEvent(resource.id, shortDay, shortDay, 8, 30, shortDay + 2, 9, 30, false);
        }
      }
    });

    const earlyEvents: number[][] = [
      [3, 2, 9, 4, 17],
      [4, 5, 7, 6, 19],
      [5, 1, 9, 3, 17],
      [3, 6, 7, 8, 19],
      [5, 4, 9, 6, 13],
      [1, 10, 9, 12, 17],
      [3, 15, 7, 16, 19],
      [4, 9, 9, 11, 13]
    ];
    earlyEvents.forEach((event: number[], index: number) => {
      addEvent(event[0], index, event[1], event[2], 0, event[3], event[4], 0, false);
    });
    return events;
  }

  public getEmployeeName(value: ResourceDetails): string {
    return (value as ResourceDetails).resourceData[(value as ResourceDetails).resource.textField] as string;
  }

  public getEmployeeDesignation(value: ResourceDetails): string {
    return (value as ResourceDetails).resourceData.designation as string;
  }

  public getEmployeeImageName(value: ResourceDetails): string {
    return this.getEmployeeName(value).toLowerCase();
  }

  public onPlacementChange(args: ChangeEventArgs): void {
    this.scheduleObj.eventSettings.placement = args.checked ? 'Exact' : 'Slot';
    this.scheduleObj.dataBind();
  }
}
