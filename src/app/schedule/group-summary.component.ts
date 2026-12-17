import { Component, ViewEncapsulation, ViewChild, Inject, AfterViewInit, OnDestroy } from '@angular/core';
import { createElement, initializeCSPTemplate } from '@syncfusion/ej2-base';
import { Tooltip, TooltipEventArgs } from '@syncfusion/ej2-popups';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { CheckBoxModule, ChangeEventArgs } from '@syncfusion/ej2-angular-buttons';
import { ScheduleComponent, EventSettingsModel, View, GroupModel, TimeScaleModel, TimelineViewsService, TimelineMonthService, ResizeService, DragAndDropService, SummaryService, PopupOpenEventArgs, EventRenderedArgs, ScheduleModule } from '@syncfusion/ej2-angular-schedule';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

/* The Angular wrapper compiles templates as ng-templates or strings, so plain functions are marked as CSP templates. */
const csp = (templateFn: (...args: any[]) => any): Function =>
  initializeCSPTemplate(function (...args: any[]): any { return templateFn(...args); });

/**
 * Schedule group summary sample
 */

@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'group-summary.html',
    styleUrls: ['group-summary.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [TimelineViewsService, TimelineMonthService, ResizeService, DragAndDropService, SummaryService],
    standalone: true,
    imports: [ScheduleModule, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class GroupSummaryComponent implements AfterViewInit, OnDestroy {
  @ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;
  public departments: Record<string, any>[] = [
    { id: 1, text: 'Cardiology', color: '#357cd2', expanded: true },
    { id: 2, text: 'Neurology', color: '#df5286', expanded: false },
    { id: 3, text: 'Orthopedics', color: '#1aaa55', expanded: true }
  ];
  public doctors: Record<string, any>[] = [
    { id: 1, text: 'Doctor John', role: 'Cardiologist', departmentId: 1, color: '#357cd2' },
    { id: 2, text: 'Doctor David', role: 'Cardiologist', departmentId: 1, color: '#5978ee' },
    { id: 3, text: 'Doctor Emma', role: 'Cardiologist', departmentId: 1, color: '#00bdae' },
    { id: 4, text: 'Doctor Sarah', role: 'Neurologist', departmentId: 2, color: '#df5286' },
    { id: 5, text: 'Doctor James', role: 'Neurologist', departmentId: 2, color: '#865fcf' },
    { id: 6, text: 'Doctor Alex', role: 'Neurologist', departmentId: 2, color: '#e56590' },
    { id: 7, text: 'Doctor Wilson', role: 'Orthopedic Surgeon', departmentId: 3, color: '#1aaa55' },
    { id: 8, text: 'Doctor Sophia', role: 'Orthopedic Surgeon', departmentId: 3, color: '#e8a317' },
    { id: 9, text: 'Doctor Noah', role: 'Orthopedic Surgeon', departmentId: 3, color: '#6f42c1' }
  ];
  private workTypes: string[] = ['Patient Consultation', 'Procedure'];
  private typeColors: Record<string, string> = { 'Patient Consultation': '#357cd2', 'Procedure': '#d9534f' };
  /* The week always starts on Monday of the current week, so the sample shows live data for the full week. */
  private today: Date = new Date();
  private weekStart: Date = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() - ((this.today.getDay() + 6) % 7));
  private daySeed: number = this.weekStart.getFullYear() * 400 + this.weekStart.getMonth() * 31 + this.weekStart.getDate();
  private collapsedOnly = false;
  private tooltip: Tooltip;

  public selectedDate: Date = new Date();
  public currentView: View = 'TimelineWeek';
  public firstDayOfWeek = 1;
  public timeScale: TimeScaleModel = { enable: true, interval: 60, slotCount: 2 };
  public group: GroupModel = { resources: ['Departments', 'Doctors'] };
  public eventSettings: EventSettingsModel = { dataSource: this.buildAppointments() };

  private seeded(seed: number): number {
    const x: number = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  /* Consultations and procedures between 9 AM and 5 PM for every doctor, Monday to Sunday. */
  private buildAppointments(): Record<string, any>[] {
    const data: Record<string, any>[] = [];
    let id = 1;
    this.doctors.forEach((doctor: Record<string, any>) => {
      for (let day = 0; day < 7; day++) {
        const weekend: boolean = day > 4;
        const count: number = weekend ? (this.seeded(this.daySeed + doctor.id * 7 + day) > 0.6 ? 1 : 0)
          : 1 + Math.floor(this.seeded(this.daySeed + doctor.id * 11 + day * 3) * 3);
        let cursor = 9;
        for (let i = 0; i < count; i++) {
          const duration: number = 1 + Math.floor(this.seeded(this.daySeed + doctor.id * 5 + day * 13 + i) * 3);
          if (cursor + duration > 17) { break; }
          const start: Date = new Date(this.weekStart.getFullYear(), this.weekStart.getMonth(), this.weekStart.getDate() + day, cursor, 0, 0);
          const type: string = this.seeded(this.daySeed + doctor.id * 3 + day * 5 + i) > 0.75 ? 'Procedure' : 'Patient Consultation';
          data.push({
            Id: id++,
            Subject: type,
            Type: type,
            StartTime: start,
            EndTime: new Date(start.getTime() + duration * 3600000),
            DoctorId: doctor.id,
            DepartmentId: doctor.departmentId
          });
          cursor += duration + Math.floor(this.seeded(this.daySeed + i + day + doctor.id) * 2);
        }
      }
    });
    return data;
  }

  private element(tag: string, className: string, html?: string): HTMLElement {
    return createElement(tag, { className: className, innerHTML: html });
  }

  /* Group summary cell: appointments (one patient each) of all doctors in the department for the cell range.
     When "Collapsed Only" is checked, the cell is shown only if args.isCollapsed is true. */
  private groupSummaryTemplate = (args: Record<string, any>): HTMLElement[] => {
    if (args.mode !== 'Refresh') { return []; }
    if (this.collapsedOnly && !args.isCollapsed) { return []; }
    const list: Record<string, any>[] = args.eventData || [];
    if (!list.length) { return []; }
    const wrapper: HTMLElement = this.element('div', 'gs-cell');
    wrapper.setAttribute('data-department', args.resourceData ? String(args.resourceData.text) : '');
    wrapper.setAttribute('data-count', String(list.length));
    wrapper.setAttribute('data-start', args.startTime.getTime());
    wrapper.setAttribute('data-end', args.endTime.getTime());
    const doctorCounts: Record<string, number> = {};
    list.forEach((appointment: Record<string, any>) => {
      doctorCounts[appointment.DoctorId] = (doctorCounts[appointment.DoctorId] || 0) + 1;
    });
    const doctorDetails: Record<string, any>[] = [];
    this.doctors.forEach((doctor: Record<string, any>) => {
      if (doctorCounts[doctor.id]) {
        doctorDetails.push({
          name: doctor.text.replace(/^Doctor\s+/i, ''),
          count: doctorCounts[doctor.id]
        });
      }
    });
    wrapper.setAttribute('data-doctors', JSON.stringify(doctorDetails));
    wrapper.appendChild(this.element('span', 'gs-points', list.length + (list.length === 1 ? ' Appointment' : ' Appointments')));
    return [wrapper];
  }

  private resourceHeaderTemplate = (data: Record<string, any>): HTMLElement[] => {
    const item: Record<string, any> = data.resourceData;
    const name: string = String(item[data.resource.textField]);
    const wrapper: HTMLElement = this.element('div', 'summary-resource');
    wrapper.appendChild(createElement('span', {
      className: 'summary-avatar', styles: 'background:' + item.color, innerHTML: name.charAt(0)
    }));
    const info: HTMLElement = this.element('span', 'summary-resource-info');
    info.appendChild(this.element('span', 'summary-resource-name', name));
    if (item.role) { info.appendChild(this.element('span', 'summary-resource-role', String(item.role))); }
    wrapper.appendChild(info);
    return [wrapper];
  }

  public views: any[] = [
    {
      option: 'TimelineDay',
      displayName: 'Timeline Day',
      resourceHeaderTemplate: csp(this.resourceHeaderTemplate),
      groupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Hour', template: csp(this.groupSummaryTemplate) }
    },
    {
      option: 'TimelineWeek',
      displayName: 'Timeline Week',
      resourceHeaderTemplate: csp(this.resourceHeaderTemplate),
      groupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Hour', template: csp(this.groupSummaryTemplate) }
    },
    {
      option: 'TimelineMonth',
      displayName: 'Timeline Month',
      resourceHeaderTemplate: csp(this.resourceHeaderTemplate),
      groupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Week', template: csp(this.groupSummaryTemplate) }
    }
  ];

  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = ['group-summary.style.css'];
  }

  public onPopupOpen(args: PopupOpenEventArgs): void {
    if (args.type !== 'Editor' || args.element.querySelector('.e-type-container')) { return; }
    /* Department and Doctor fields are kept as given by the default editor; the Appointment Type field is added after them. */
    const row: HTMLElement = createElement('div', { className: 'custom-field-row e-type-container' });
    const resourceRows: NodeListOf<Element> = args.element.querySelectorAll('.e-resources');
    const anchor: Element = resourceRows.length ? resourceRows[resourceRows.length - 1] : args.element.querySelector('.e-title-location-row');
    anchor.parentNode.insertBefore(row, anchor.nextSibling);
    const typeContainer: HTMLElement = createElement('div', { className: 'custom-field-container' });
    const typeInput: HTMLInputElement = createElement('input', { className: 'e-field', attrs: { name: 'Type' } }) as HTMLInputElement;
    typeContainer.appendChild(typeInput);
    row.appendChild(typeContainer);
    new DropDownList({
      dataSource: this.workTypes,
      value: args.data && args.data.Type ? args.data.Type : this.workTypes[0],
      floatLabelType: 'Always', placeholder: 'Appointment Type'
    }).appendTo(typeInput);
    typeInput.setAttribute('name', 'Type');
  }

  public onEventRendered(args: EventRenderedArgs): void {
    args.element.style.backgroundColor = this.typeColors[args.data.Type as string] || '#357cd2';
  }

  public onCollapsedOnlyChange(args: ChangeEventArgs): void {
    this.collapsedOnly = args.checked;
    this.scheduleObj.refreshSummary();
  }

  public ngAfterViewInit(): void {
    /* Tooltip for the group summary cells. */
    this.tooltip = new Tooltip({
      target: '.gs-cell',
      position: 'TopCenter',
      beforeRender: (args: TooltipEventArgs) => {
        const cell: HTMLElement = args.target;
        const fmt = (ms: string): string => {
          const date: Date = new Date(Number(ms));
          const hour: number = date.getHours() % 12 || 12;
          return hour + (date.getHours() >= 12 ? 'PM' : 'AM');
        };
        const start: string = fmt(cell.getAttribute('data-start'));
        const doctorDetails: Record<string, any>[] = JSON.parse(cell.getAttribute('data-doctors') || '[]');
        const doctorsContent: string = doctorDetails.map((doctor: Record<string, any>) => {
          return '<div class="gs-tooltip-row"><span>' + doctor.name + '</span><b>' +
            doctor.count + '</b></div>';
        }).join('');
        this.tooltip.content = '<b>' + cell.getAttribute('data-department') + '</b> at ' +
          start + '<br/>' + doctorsContent;
      }
    }, '#schedule');
  }

  public ngOnDestroy(): void {
    if (this.tooltip) {
      this.tooltip.destroy();
    }
  }
}
