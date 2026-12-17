import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    ScheduleComponent, ScheduleModule, TimelineViews, TimelineViewsService, Resize, ResizeService, DragAndDrop, DragAndDropService, ScrollTracker,
    EventRenderedArgs, ScrollChangeEventArgs, ResourceDetails, GroupModel, EventSettingsModel, ActionEventArgs
} from '@syncfusion/ej2-angular-schedule';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

ScheduleComponent.Inject(TimelineViews, Resize, DragAndDrop, ScrollTracker);

const getDate: (hours: number, minutes?: number) => Date = (hours: number, minutes: number = 0): Date =>
    new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), hours, minutes);

@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'partner-scheduler.html',
    styleUrls: ['partner-scheduler.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [TimelineViewsService, ResizeService, DragAndDropService],
    standalone: true,
    imports: [ScheduleModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class PartnerSchedulerComponent {
    @ViewChild('scheduleObj1') public scheduler1: ScheduleComponent;
    @ViewChild('scheduleObj2') public scheduler2: ScheduleComponent;

    public selectedDate: Date = new Date();
    public group: GroupModel = { resources: ['Projects'] };
    public timeScale: Record<string, any> = { enable: true, interval: 60, slotCount: 1 };

    // Shared resource data for both schedulers
    public sharedResources: Record<string, any>[] = [
        { Id: 1, Text: 'Arcady', Role: 'Core developer', Color: '#8e24aa' },
        { Id: 2, Text: 'Dave', Role: 'Tech Sales', Color: '#3949ab' },
        { Id: 3, Text: 'Henrik', Role: 'Sales', Color: '#1e88e5' },
        { Id: 4, Text: 'Linda', Role: 'Core developer', Color: '#00acc1' },
        { Id: 5, Text: 'Benjamin', Role: 'Core developer', Color: '#43a047' },
        { Id: 6, Text: 'Chloe', Role: 'Core developer', Color: '#fb8c00' }
    ];
    public schedule1Resources: Record<string, any>[] = this.sharedResources;
    public schedule2Resources: Record<string, any>[] = this.sharedResources;
    public eventSettings: EventSettingsModel = {
        dataSource: [
            { Id: 1, Subject: 'First Task', StartTime: getDate(10), EndTime: getDate(12), ResourceId: 1, CategoryColor: '#8e24aa' },
            { Id: 2, Subject: 'Second Task', StartTime: getDate(12), EndTime: getDate(13), ResourceId: 2, CategoryColor: '#3949ab' },
            { Id: 3, Subject: 'Third Task', StartTime: getDate(14), EndTime: getDate(16), ResourceId: 3, CategoryColor: '#1e88e5' },
            { Id: 4, Subject: 'Fourth Task', StartTime: getDate(8), EndTime: getDate(11), ResourceId: 4, CategoryColor: '#00acc1' },
            { Id: 5, Subject: 'Fifth Task', StartTime: getDate(15), EndTime: getDate(17), ResourceId: 1, CategoryColor: '#43a047' },
            { Id: 6, Subject: 'Sixth Task', StartTime: getDate(16), EndTime: getDate(18), ResourceId: 2, CategoryColor: '#c0ca33' }
        ],
        fields: {
            id: 'Id',
            subject: { name: 'Subject', title: 'Task Name' },
            startTime: { name: 'StartTime', title: 'Start Time' },
            endTime: { name: 'EndTime', title: 'End Time' }
        }
    };

    private isScheduler1Syncing: boolean = false;
    private isScheduler2Syncing: boolean = false;
    private isNavigationSyncing: boolean = false;

    public getEmployeeName(data: ResourceDetails): string {
        if (!data) {
            return '';
        }
        if (data.resourceData && data.resource && data.resource.textField) {
            return (data.resourceData[data.resource.textField] as string) || '';
        }
        return data.resourceName || (data.resourceData ? (data.resourceData.Text as string) : '') || '';
    }

    public getEmployeeImage(data: ResourceDetails): string {
        const name: string = this.getEmployeeName(data);
        return name ? name.toLowerCase().replace(/\s+/g, '-') : '';
    }

    public getEmployeeRole(data: ResourceDetails): string {
        return data && data.resourceData && data.resourceData.Role ? data.resourceData.Role as string : '';
    }

    public onEventRendered(args: EventRenderedArgs): void {
        const color: string = args.data.CategoryColor as string;
        if (color) {
            args.element.style.backgroundColor = color;
            args.element.style.borderColor = color;
        }
    }

    public onScrollChange1(args: ScrollChangeEventArgs): void {
        this.syncScroll(args, this.scheduler2, this.isScheduler2Syncing, (value: boolean) => { this.isScheduler1Syncing = value; });
    }

    public onScrollChange2(args: ScrollChangeEventArgs): void {
        this.syncScroll(args, this.scheduler1, this.isScheduler1Syncing, (value: boolean) => { this.isScheduler2Syncing = value; });
    }

    private syncScroll(args: ScrollChangeEventArgs, target: ScheduleComponent, partnerSyncing: boolean,
                       setSyncing: (value: boolean) => void): void {
        if (partnerSyncing) {
            return;
        }
        setSyncing(true);
        const scrollPos: number = (args.position && typeof args.position.left === 'number') ?
            args.position.left : (args as Record<string, any>).left;
        (target as Record<string, any>).setScrollPosition({
            region: args.region,
            top: args.position.top,
            left: scrollPos
        });
        window.requestAnimationFrame((): void => setSyncing(false));
    }

    public onActionComplete(args: ActionEventArgs, source: ScheduleComponent): void {
        const partner: ScheduleComponent = source === this.scheduler1 ? this.scheduler2 : this.scheduler1;
        if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
            partner.refreshEvents();
        }
        if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
            this.syncPartnerSchedulers();
        }
    }

    private syncPartnerSchedulers(): void {
        if (this.isNavigationSyncing) {
            return;
        }
        this.isNavigationSyncing = true;
        this.scheduler2.currentView = this.scheduler1.currentView;
        this.scheduler2.selectedDate = new Date(this.scheduler1.selectedDate);
        this.scheduler2.dataBind();
        window.requestAnimationFrame((): void => { this.isNavigationSyncing = false; });
    }
}
