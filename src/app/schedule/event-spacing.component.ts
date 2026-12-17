import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import {
    ScheduleComponent,
    ScheduleModule,
    DayService,
    TimelineViewsService,
    ResizeService,
    DragAndDropService,
    View,
    GroupModel,
    EventSettingsModel
} from '@syncfusion/ej2-angular-schedule';
import { EventSpacingModel } from '@syncfusion/ej2-schedule';
import {
    SliderModule,
    ChangeEventArgs as SliderChangeEventArgs,
    TooltipDataModel
} from '@syncfusion/ej2-angular-inputs';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

/**
 * Schedule event spacing sample
 */
@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'event-spacing.html',
    styleUrls: ['event-spacing.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [DayService, TimelineViewsService, ResizeService, DragAndDropService],
    standalone: true,
    imports: [ScheduleModule, SliderModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class EventSpacingComponent {
    @ViewChild('scheduleObj')
    public scheduleObj: ScheduleComponent;

    public selectedDate: Date = new Date();
    public currentView: View = 'TimelineWeek';

    public group: GroupModel = {
        resources: ['Attendees']
    };

    public resourceDataSource: Record<string, any>[] = [
        { Text: 'Nancy', Id: 1, Color: '#1aaa55' },
        { Text: 'Steven', Id: 2, Color: '#357cd2' },
        { Text: 'Janet', Id: 3, Color: '#7fa900' },
        { Text: 'Andrew', Id: 4, Color: '#ea7a57' },
        { Text: 'Michael', Id: 5, Color: '#00bdae' },
        { Text: 'Robert', Id: 6, Color: '#f57f17' }
    ];

    public eventSpacing: EventSpacingModel = {
        gap: 4,
        leadingSpace: 4,
        trailingSpace: 4
    };

    public sliderTooltip: TooltipDataModel = {
        placement: 'Before',
        isVisible: true,
        showOn: 'Hover'
    };

    public eventSettings: EventSettingsModel = {
        dataSource: this.generateEventData()
    };

    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['event-spacing.style.css'];
    }

    public onGapChange(args: SliderChangeEventArgs): void {
        this.eventSpacing = {
            ...this.eventSpacing,
            gap: args.value as number
        };
    }

    public onLeadingSpaceChange(args: SliderChangeEventArgs): void {
        this.eventSpacing = {
            ...this.eventSpacing,
            leadingSpace: args.value as number
        };
    }

    public onTrailingSpaceChange(args: SliderChangeEventArgs): void {
        this.eventSpacing = {
            ...this.eventSpacing,
            trailingSpace: args.value as number
        };
    }

    private generateEventData(): Record<string, any>[] {
        const resourceCount: number = this.resourceDataSource.length;

        // Intentionally overlapping appointment time slots to demonstrate spacing.
        // All three slots overlap one another — no slot is isolated.
        const overlappingSlots: Record<string, any>[] = [
            { startH: 9, startM: 0, endH: 12, endM: 0 },
            { startH: 10, startM: 0, endH: 13, endM: 0 },
            { startH: 11, startM: 30, endH: 15, endM: 0 }
        ];

        // Realistic business-use-case subjects (reused from Scheduler samples)
        const appointmentSubjects: string[] = [
            'Planning Meeting', 'Design Review', 'Sprint Standup', 'Project Kickoff',
            'Code Review', 'Team Sync', 'Client Meeting', 'QA Testing',
            'Documentation Sprint', 'Lunch & Learn', 'Architecture Discussion', 'Retrospective'
        ];

        // Calculate the start of the current week (Monday)
        const today: Date = new Date();
        const dayOfWeek: number = today.getDay();
        const mondayOffset: number = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
        const weekStart: Date = new Date(today);
        weekStart.setDate(today.getDate() + mondayOffset);

        // Generate overlapping appointments for all 7 days of the current week
        const eventData: Record<string, any>[] = [];
        let id: number = 1;

        for (let day: number = 0; day < 7; day++) {
            const currentDate: Date = new Date(weekStart);
            currentDate.setDate(currentDate.getDate() + day);

            for (let rIdx: number = 0; rIdx < resourceCount; rIdx++) {
                for (let a: number = 0; a < overlappingSlots.length; a++) {
                    const slot: Record<string, any> = overlappingSlots[a];
                    const startTime: Date = new Date(currentDate);
                    startTime.setHours(slot.startH, slot.startM, 0, 0);
                    const endTime: Date = new Date(currentDate);
                    endTime.setHours(slot.endH, slot.endM, 0, 0);

                    eventData.push({
                        Id: id,
                        Subject: appointmentSubjects[(rIdx * 3 + a) % appointmentSubjects.length],
                        StartTime: startTime,
                        EndTime: endTime,
                        AttendeeId: rIdx + 1
                    });
                    id++;
                }
            }
        }

        return eventData;
    }
}
