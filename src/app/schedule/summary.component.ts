import { Component, ViewEncapsulation, ViewChild, Inject, OnDestroy } from '@angular/core';
import { createElement, initializeCSPTemplate } from '@syncfusion/ej2-base';
import { Dialog } from '@syncfusion/ej2-popups';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { ScheduleComponent, EventSettingsModel, View, TimeScaleModel, DayService, MonthService, TimelineViewsService, ResizeService, DragAndDropService, SummaryService, PopupOpenEventArgs, ActionEventArgs, ScheduleModule } from '@syncfusion/ej2-angular-schedule';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

/* The Angular wrapper compiles templates as ng-templates or strings, so plain functions are marked as CSP templates. */
const csp = (templateFn: (...args: any[]) => any): Function =>
  initializeCSPTemplate(function (...args: any[]): any { return templateFn(...args); });

/**
 * Schedule multi summary sample
 */

@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'summary.html',
    styleUrls: ['summary.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [DayService, MonthService, TimelineViewsService, ResizeService, DragAndDropService, SummaryService],
    standalone: true,
    imports: [ScheduleModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class SummaryComponent implements OnDestroy {
  @ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;
  public members: Record<string, any>[] = [
    { id: 1, text: 'Amelia Watson', teamId: 1, role: 'Tech Lead', color: '#357cd2' },
    { id: 2, text: 'Daniel Carter', teamId: 1, role: 'Developer', color: '#5978ee' },
    { id: 3, text: 'Isla Turner', teamId: 2, role: 'UX Designer', color: '#df5286' },
    { id: 4, text: 'Leo Parker', teamId: 2, role: 'UI Designer', color: '#865fcf' },
    { id: 5, text: 'Oscar Reed', teamId: 3, role: 'Support Engineer', color: '#1aaa55' },
    { id: 6, text: 'Ruby Nash', teamId: 3, role: 'Success Manager', color: '#00bdae' },
    { id: 7, text: 'Ethan Scott', teamId: 1, role: 'Senior Developer', color: '#ea7a57' },
    { id: 8, text: 'Sophia Green', teamId: 2, role: 'Product    Designer', color: '#7fa900' },
    { id: 9, text: 'Liam Cooper', teamId: 3, role: 'Support     Specialist', color: '#8e24aa' },
    { id: 10, text: 'Mia Brooks', teamId: 1, role: 'QA Engineer', color: '#f57c00' }
  ];
  /* Billing rate per hour for each team, used to calculate the revenue KPI. */
  private hourlyRate: Record<number, number> = { 1: 120, 2: 95, 3: 60 };
  private subjects: Record<number, string[]> = {
    1: ['Sprint Planning', 'Feature Development', 'Code Review', 'Architecture Review', 'Release Readiness'],
    2: ['Design Sprint', 'Prototype Review', 'User Research', 'Design System Update', 'Usability Testing'],
    3: ['Customer Onboarding', 'Ticket Triage', 'Escalation Call', 'Product Training', 'Feedback Review']
  };
  /* The week always starts on Monday of the current week, so the sample shows live data. */
  private today: Date = new Date();
  private weekStart: Date = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() - ((this.today.getDay() + 6) % 7));
  /* Appointments are generated between 8 AM and 6 PM, so a working day has 10 hours of capacity. */
  private OFFICE_START_HOUR = 8;
  private OFFICE_END_HOUR = 18;
  private dayHours: number = this.OFFICE_END_HOUR - this.OFFICE_START_HOUR;
  private needsRefresh = true;
  private dialogHost: HTMLElement;
  private schedulerHoursDialog: Dialog;

  public selectedDate: Date = new Date();
  public currentView: View = 'TimelineWeek';
  public firstDayOfWeek = 1;
  public timeScale: TimeScaleModel = { enable: true, interval: 120, slotCount: 1 };
  public eventSettings: EventSettingsModel = { dataSource: this.buildAppointments() };

  /* Deterministic pseudo random generator keeps the layout stable between renders of the same day. */
  private seeded(seed: number): number {
    const x: number = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  /* Generates appointments for every member for the full week, including the current day. */
  private buildAppointments(): Record<string, any>[] {
    const data: Record<string, any>[] = [];
    let id = 1;
    const daySeed: number = this.weekStart.getFullYear() * 400 + this.weekStart.getMonth() * 31 + this.weekStart.getDate();
    this.members.forEach((member: Record<string, any>) => {
      for (let day = 0; day < 31; day++) {
        const weekend: boolean = day > 4;
        const count: number = weekend ? (this.seeded(daySeed + member.id * 7 + day) > 0.7 ? 1 : 0)
          : 2 + Math.floor(this.seeded(daySeed + member.id * 11 + day * 3) * 3);
        let cursor: number = 10 + Math.floor(this.seeded(daySeed + member.id + day) * 2);
        for (let i = 0; i < count; i++) {
          const duration: number = 1 + Math.floor(this.seeded(daySeed + member.id * 5 + day * 13 + i) * 3) * 0.5 + (i % 2) * 0.5;
          if (cursor + duration > 18) {
            break;
          }
          const start: Date = new Date(this.weekStart.getFullYear(), this.weekStart.getMonth(), this.weekStart.getDate() + day);
          start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
          const pool: string[] = this.subjects[member.teamId];
          data.push({
            Id: id++,
            Subject: pool[(member.id + day + i) % pool.length],
            StartTime: start,
            EndTime: new Date(start.getTime() + duration * 3600000),
            Revenue: Math.round(duration * this.hourlyRate[member.teamId]),
            MemberId: member.id
          });
          cursor += duration + 0.5 + Math.floor(this.seeded(daySeed + i + day) * 2) * 0.5;
        }
      }
    });
    return data;
  }

  /* Calculates the KPIs of a summary cell from the events inside its time range and resource scope. */
  private calculate(args: Record<string, any>): Record<string, number> {
    const rangeStart: number = args.startTime.getTime();
    const rangeEnd: number = args.endTime.getTime();
    let hours = 0;
    let revenue = 0;
    const list: Record<string, any>[] = args.eventData || [];
    list.forEach((item: Record<string, any>) => {
      const start: number = new Date(item.StartTime).getTime();
      const end: number = new Date(item.EndTime).getTime();
      const overlap: number = Math.max(0, Math.min(end, rangeEnd) - Math.max(start, rangeStart)) / 3600000;
      hours += overlap;
      revenue += (overlap / ((end - start) / 3600000)) * (Number(item.Revenue) || 0);
    });
    /* Capacity: working hours of the cell range multiplied by the members covered by the cell. */
    const rangeHours: number = (rangeEnd - rangeStart) / 3600000;
    const days: number = args.shownDates ? args.shownDates.length : 1;
    const resource: Record<string, any> = args.resourceData;
    const headcount: number = resource ? 1 : this.members.length;
    const capacity: number = (rangeHours > this.dayHours ? days * this.dayHours : rangeHours * days) * headcount;
    return {
      count: list.length, hours: Math.round(hours * 10) / 10, revenue: Math.round(revenue * 100) / 100,
      capacity: capacity, utilization: capacity > 0 ? Math.min(100, Math.round((hours / capacity) * 100)) : 0
    };
  }

  /*
  * Ensures that an event remains within the visible working hours
  * and does not continue into another day.
  */
  private isWithinSchedulerHours(eventData: Record<string, any>): boolean {
    if (!eventData || !eventData.StartTime || !eventData.EndTime) {
      return false;
    }

    const start: Date = new Date(eventData.StartTime);
    const end: Date = new Date(eventData.EndTime);

    if (
      isNaN(start.getTime()) ||
      isNaN(end.getTime()) ||
      end <= start ||
      eventData.IsAllDay
    ) {
      return false;
    }

    const isSameDate: boolean =
      start.getFullYear() === end.getFullYear() &&
      start.getMonth() === end.getMonth() &&
      start.getDate() === end.getDate();

    if (!isSameDate) {
      return false;
    }

    const startBoundary: Date = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate(),
      this.OFFICE_START_HOUR,
      0,
      0,
      0
    );

    const endBoundary: Date = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate(),
      this.OFFICE_END_HOUR,
      0,
      0,
      0
    );

    return start >= startBoundary && end <= endBoundary;
  }

  private money(value: number): string { return '$' + (value >= 1000 ? (value / 1000).toFixed(1) + 'k' : String(value)); }
  private level(percent: number): string { return percent >= 70 ? 'high' : percent >= 35 ? 'medium' : percent > 0 ? 'low' : 'none'; }
  private text(className: string, content: string): HTMLElement {
    return createElement('span', { className: className, innerHTML: content });
  }
  /* One KPI line: label on the left, value on the right. */
  private kpi(label: string, value: string, className?: string): HTMLElement {
    const line: HTMLElement = createElement('div', { className: 'summary-kpi' + (className ? ' ' + className : '') });
    line.appendChild(this.text('summary-kpi-label', label));
    line.appendChild(this.text('summary-kpi-value', value));
    return line;
  }
  /* ---------- Multi-KPI summary templates ---------- */
  /* The vertical Day view has narrow cells, so it uses a compact layout: values only, labelled by the summary headers. */
  private isCompact(): boolean { return this.scheduleObj.currentView === 'Day'; }
  /* Value with a small caption below it, used by the compact column cell. */
  private stat(label: string, value: string): HTMLElement {
    const item: HTMLElement = createElement('div', { className: 'summary-stat' });
    item.appendChild(this.text('summary-kpi-value', value));
    item.appendChild(this.text('summary-kpi-label', label));
    return item;
  }
  /* Summary row cell: Events, Hours and Revenue of one day (Day) or one week (Timeline Week). */
  private rowTemplate = (args: Record<string, any>): HTMLElement[] => {
    if (args.mode !== 'Refresh') { return []; }
    const m: Record<string, number> = this.calculate(args);
    const compact: boolean = this.isCompact();
    const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-row-cell level-' + this.level(m.utilization) });
    wrapper.appendChild(compact ? this.text('summary-value', String(m.count)) : this.kpi('Events', String(m.count)));
    wrapper.appendChild(compact ? this.text('summary-value', m.hours + 'h') : this.kpi('Hours', m.hours + 'h'));
    wrapper.appendChild(compact ? this.text('summary-value', this.money(m.revenue)) : this.kpi('Revenue', this.money(m.revenue)));
    return [wrapper];
  }
  /* Summary column cell: Tasks, Hours and Utilization of one resource row (Timeline Week) or one time slot (Day). */
  private columnTemplate = (args: Record<string, any>): HTMLElement[] => {
    if (args.mode !== 'Refresh') { return []; }
    const m: Record<string, number> = this.calculate(args);
    const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-column-cell level-' + this.level(m.utilization) });
    if (this.isCompact()) {
      wrapper.classList.add('summary-compact');
      wrapper.appendChild(this.stat('Tasks', String(m.count)));
      wrapper.appendChild(this.stat('Hours', m.hours + 'h'));
      wrapper.appendChild(this.stat('Util', m.utilization + '%'));
      return [wrapper];
    }
    wrapper.appendChild(this.kpi('Tasks', String(m.count)));
    wrapper.appendChild(this.kpi('Hours', m.hours + 'h'));
    wrapper.appendChild(this.kpi('Util', m.utilization + '%', 'summary-util'));
    const bar: HTMLElement = createElement('div', { className: 'summary-bar' });
    bar.appendChild(createElement('div', { className: 'summary-bar-fill', styles: 'width:' + m.utilization + '%' }));
    wrapper.appendChild(bar);
    return [wrapper];
  }
  /* Grand total cell where the summary row and the summary column meet. */
  private totalTemplate = (args: Record<string, any>): HTMLElement[] => {
    if (args.mode !== 'Refresh') { return []; }
    const m: Record<string, number> = this.calculate(args);
    const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-total' });
    wrapper.appendChild(this.kpi('Events', String(m.count)));
    wrapper.appendChild(this.kpi('Hours', m.hours + 'h'));
    wrapper.appendChild(this.kpi('Revenue', this.money(m.revenue)));
    return [wrapper];
  }
  /* In the compact layout the row label lists the KPIs one below the other, in the same order as the row cell values. */
  private rowLabelTemplate = (): HTMLElement[] => {
    const label: HTMLElement = createElement('div', { className: 'summary-label' });
    ['Events', 'Hours', 'Revenue'].forEach((name: string) => { label.appendChild(this.text('summary-label-line', name)); });
    return [label];
  }
  private columnLabelTemplate = (): HTMLElement[] => [
    createElement('div', { className: 'summary-label summary-label-column', innerHTML: 'Summary' })
  ]
  /* ---------- Resource header template ---------- */
  private resourceHeaderTemplate = (data: Record<string, any>): HTMLElement[] => {
    const item: Record<string, any> = data.resourceData;
    const wrapper: HTMLElement = createElement('div', { className: 'summary-resource' });
    const name: string = String(item[data.resource.textField]);
    wrapper.appendChild(createElement('span', {
      className: 'summary-avatar', styles: 'background:' + item.color, innerHTML: name.charAt(0)
    }));
    const info: HTMLElement = createElement('span', { className: 'summary-resource-info' });
    info.appendChild(this.text('summary-resource-name', name));
    if (item.role) {
      info.appendChild(this.text('summary-resource-role', String(item.role)));
    }
    wrapper.appendChild(info);
    return [wrapper];
  }
  private monthRowTemplate = (args: Record<string, any>): HTMLElement[] => {
    if (args.mode !== 'Refresh') { return []; }
    const m: Record<string, number> = this.calculate(args);
    const wrapper: HTMLElement = createElement('div', {
      className: 'summary-cell summary-row-cell summary-month-cell level-' + this.level(m.utilization)
    });
    wrapper.appendChild(this.text('summary-value', String(m.count + ' Tasks')));
    return [wrapper];
  }
  private monthTotalTemplate = (args: Record<string, any>): HTMLElement[] => {
    if (args.mode !== 'Refresh') { return []; }
    const m: Record<string, number> = this.calculate(args);
    const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-total' });
    wrapper.appendChild(this.kpi('Hours', m.hours + 'h'));
    return [wrapper];
  }

  /* ---------- Views ---------- */
  private summaryRow: Record<string, any> = {
    enable: true, cellUnit: 'Week', template: csp(this.rowTemplate),
    labelTemplate: csp(this.rowLabelTemplate), totalTemplate: csp(this.totalTemplate)
  };
  private summaryColumn: Record<string, any> = {
    enable: true, template: csp(this.columnTemplate), labelTemplate: csp(this.columnLabelTemplate)
  };
  private daySummaryColumn: Record<string, any> = {
    enable: true, cellUnit: 'MajorSlot', template: csp(this.columnTemplate), labelTemplate: csp(this.columnLabelTemplate)
  };
  private timelineSummaryRow: Record<string, any> = {
    enable: true, cellUnit: 'Hour', template: csp(this.rowTemplate),
    labelTemplate: csp(this.rowLabelTemplate), totalTemplate: csp(this.totalTemplate)
  };
  private monthSummaryRow: Record<string, any> = {
    enable: true, template: csp(this.monthRowTemplate), totalTemplate: csp(this.monthTotalTemplate)
  };
  public views: any[] = [
    {
      option: 'Day',
      displayName: 'Day',
      timeScale: { enable: true, interval: 60, slotCount: 2 },
      summaryRow: this.summaryRow,
      summaryColumn: this.daySummaryColumn,
      group: { resources: ['Members'] }
    },
    {
      option: 'Month',
      displayName: 'Month',
      summaryRow: this.monthSummaryRow,
      summaryColumn: this.summaryColumn
    },
    {
      option: 'TimelineWeek',
      displayName: 'Timeline Week',
      resourceHeaderTemplate: csp(this.resourceHeaderTemplate),
      timeScale: { enable: true, interval: 120, slotCount: 4 },
      summaryRow: this.timelineSummaryRow,
      summaryColumn: this.summaryColumn,
      group: { resources: ['Members'] }
    }
  ];

  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = ['summary.style.css'];
    /* Reusable validation dialog shown when an event is outside working hours. */
    this.dialogHost = createElement('div', {
      id: 'scheduler-hours-dialog'
    });

    document.body.appendChild(this.dialogHost);

    this.schedulerHoursDialog = new Dialog({
      header: 'Outside Working Hours',
      content: 'Events can only be scheduled within working hours',
      width: '420px',
      isModal: true,
      visible: false,
      showCloseIcon: true,
      closeOnEscape: true,
      target: document.body,
      buttons: [
        {
          click: () => {
            this.schedulerHoursDialog.hide();
          },
          buttonModel: {
            content: 'OK',
            isPrimary: true
          }
        }
      ]
    });

    this.schedulerHoursDialog.appendTo(this.dialogHost);
  }

  private showSchedulerHoursDialog(): void {
    if (!this.schedulerHoursDialog.visible) {
      this.schedulerHoursDialog.show();
    }
  }

  public onPopupOpen(args: PopupOpenEventArgs): void {
    /* Custom editor field: the Revenue of the appointment is edited along with the other event fields. */
    if (args.type !== 'Editor' || args.element.querySelector('.e-revenue-container')) { return; }
    const row: HTMLElement = createElement('div', { className: 'custom-field-row e-revenue-container' });
    const formElement: HTMLElement = args.element.querySelector('.e-schedule-form');
    formElement.firstChild.insertBefore(row, args.element.querySelector('.e-title-location-row').nextSibling);
    const container: HTMLElement = createElement('div', { className: 'custom-field-container' });
    const input: HTMLInputElement = createElement('input', { className: 'e-field', attrs: { name: 'Revenue' } }) as HTMLInputElement;
    container.appendChild(input);
    row.appendChild(container);
    new NumericTextBox({
      value: args.data && args.data.Revenue ? Number(args.data.Revenue) : 0,
      min: 0, format: 'c0', floatLabelType: 'Always', placeholder: 'Revenue'
    }).appendTo(input);
    input.setAttribute('name', 'Revenue');
  }

  public onActionBegin(args: ActionEventArgs): void {
    if (
      args.requestType !== 'eventCreate' &&
      args.requestType !== 'eventChange'
    ) {
      return;
    }

    const changedEvents: Record<string, any>[] = Array.isArray(args.data) ? args.data : [args.data];

    for (let index = 0; index < changedEvents.length; index++) {
      if (!this.isWithinSchedulerHours(changedEvents[index])) {
        args.cancel = true;
        this.showSchedulerHoursDialog();
        return;
      }
    }
  }

  public onDataBound(): void {
    /* refreshEvents triggers dataBound again, so it is called once per render (initial and after navigation). */
    if (this.needsRefresh) {
      this.needsRefresh = false;
      this.scheduleObj.refreshEvents();
    }
  }

  public onActionComplete(args: ActionEventArgs): void {
    /* Re-arm the single refresh so the summary is recalculated after a view switch or date navigation. */
    if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
      this.needsRefresh = true;
    }
  }

  public ngOnDestroy(): void {
    this.schedulerHoursDialog.destroy();
    this.dialogHost.remove();
  }
}
