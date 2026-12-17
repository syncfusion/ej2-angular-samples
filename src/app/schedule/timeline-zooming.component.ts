import {
    Component,
    ViewChild,
    ViewEncapsulation
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
    ScheduleComponent,
    ActionEventArgs,
    TimelineViewsService,
    TimelineMonthService,
    TimelineYearService,
    ResizeService,
    DragAndDropService,
    ScheduleModule,
    ZoomLevel
} from '@syncfusion/ej2-angular-schedule';

import {
    SliderAllModule,
    ChangeEventArgs as SliderChangeEventArgs
} from '@syncfusion/ej2-angular-inputs';

import {
    SBDescriptionComponent
} from '../common/dp.component';

import {
    SBActionDescriptionComponent
} from '../common/adp.component';

interface OwnerRecord {
    Id: number;
    Text: string;
    Designation: string;
    Initial: string;
    Color: string;
    ImageSrc: string;
}

interface EventRecord {
    Id: number;
    Subject: string;
    StartTime: Date;
    EndTime: Date;
    OwnerId: number;
}

/**
 * Schedule timeline zooming sample
 */
@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'timeline-zooming.html',
    styleUrls: ['timeline-zooming.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        TimelineViewsService,
        TimelineMonthService,
        TimelineYearService,
        ResizeService,
        DragAndDropService
    ],
    standalone: true,
    imports: [
        CommonModule,
        ScheduleModule,
        SliderAllModule,
        SBActionDescriptionComponent,
        SBDescriptionComponent
    ]
})
// tslint:disable-next-line:max-classes-per-file
export class TimelineZoomingComponent {
    @ViewChild('scheduleObj')
    public scheduleObj: ScheduleComponent;

    public currentYear: number =
        new Date().getFullYear();

    public selectedDate: Date =
        new Date(this.currentYear, 5, 1);

    public group: Record<string, any> = {
        byGroupID: false,
        resources: ['Owners']
    };

    public allowMultiple: boolean = false;

    public resourceDataSource: OwnerRecord[] = [
        {
            Id: 1,
            Text: 'Alice',
            Designation: 'Designer',
            Initial: 'A',
            Color: '#ea7a57',
            ImageSrc: 'alice'
        },
        {
            Id: 2,
            Text: 'James',
            Designation: 'Developer',
            Initial: 'J',
            Color: '#7fa900',
            ImageSrc: 'James'
        },
        {
            Id: 3,
            Text: 'Grace',
            Designation: 'DB Administrator',
            Initial: 'G',
            Color: '#5978ee',
            ImageSrc: 'Grace'
        },
        {
            Id: 4,
            Text: 'David',
            Designation: 'Quality Analyst',
            Initial: 'D',
            Color: '#fec200',
            ImageSrc: 'David'
        },
        {
            Id: 5,
            Text: 'Emma',
            Designation: 'Project Manager',
            Initial: 'E',
            Color: '#df5286',
            ImageSrc: 'Emma'
        },
        {
            Id: 6,
            Text: 'Olivia',
            Designation: 'DevOps Engineer',
            Initial: 'O',
            Color: '#00bdae',
            ImageSrc: 'Olivia'
        }
    ];

    public zoomLevels: ZoomLevel[] = [
        {
            key: 'year-compact',
            option: 'TimelineYear',
            orientation: 'Vertical',
            displayName: 'Year (Compact)'
        },
        {
            key: 'month-compact',
            option: 'TimelineMonth',
            displayName: 'Month (Compact)',
            cellWidth: 50
        },
        {
            key: 'month-medium',
            option: 'TimelineMonth',
            displayName: 'Month (Medium)',
            cellWidth: 80
        },
        {
            key: 'month-wide',
            option: 'TimelineMonth',
            displayName: 'Month (Wide)',
            cellWidth: 120
        },
        {
            key: 'week-compact',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Compact)',
            cellWidth: 50,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'week-medium',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Medium)',
            cellWidth: 80,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'week-wide',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Wide)',
            cellWidth: 120,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-compact',
            option: 'TimelineDay',
            displayName: 'Day 60m (Compact)',
            cellWidth: 50,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-medium',
            option: 'TimelineDay',
            displayName: 'Day 60m (Medium)',
            cellWidth: 80,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-wide',
            option: 'TimelineDay',
            displayName: 'Day 60m (Wide)',
            cellWidth: 120,
            timeScale: {
                enable: true,
                interval: 60
            }
        }
    ];

    public currentZoomIndex: number = 0;

    public zoomLevel: string =
        this.zoomLevels[this.currentZoomIndex].key;

    public getDate(
        month: number,
        day: number
    ): Date {
        return new Date(
            this.currentYear,
            month,
            day
        );
    }

    public createEvent(
        id: number,
        subject: string,
        month: number,
        startDay: number,
        endDay: number,
        ownerId: number
    ): EventRecord {
        return {
            Id: id,
            Subject: subject,
            StartTime: this.getDate(month, startDay),
            EndTime: this.getDate(month, endDay),
            OwnerId: ownerId
        };
    }

    public eventData: EventRecord[] = [
    // January to May
    this.createEvent(1, 'Project Kickoff', 0, 5, 8, 1),
    this.createEvent(2, 'Requirements Gathering', 0, 15, 18, 2),
    this.createEvent(3, 'Database Design', 1, 10, 13, 3),
    this.createEvent(4, 'UI Design', 2, 8, 11, 1),
    this.createEvent(5, 'API Development', 3, 3, 6, 2),
    this.createEvent(6, 'Database Optimization', 4, 8, 11, 3),

    // June
    this.createEvent(7, 'Mid-Year Planning', 5, 2, 5, 5),
    this.createEvent(8, 'Performance Tuning', 5, 7, 10, 2),
    this.createEvent(9, 'Security Assessment', 5, 11, 14, 3),
    this.createEvent(10, 'Design System Review', 5, 15, 18, 1),
    this.createEvent(11, 'Release Development', 5, 15, 18, 2),
    this.createEvent(12, 'Database Security Audit', 5, 15, 18, 3),
    this.createEvent(13, 'Regression Test Cycle', 5, 15, 18, 4),
    this.createEvent(14, 'Release Coordination', 5, 15, 18, 5),
    this.createEvent(15, 'CI/CD Pipeline Review', 5, 15, 18, 6),
    this.createEvent(16, 'Accessibility Review', 5, 16, 18, 1),
    this.createEvent(17, 'Integration Testing', 5, 16, 19, 4),
    this.createEvent(18, 'Deployment Validation', 5, 17, 20, 6),
    this.createEvent(19, 'Mid-Year Release', 5, 22, 25, 5),

    // July
    this.createEvent(20, 'User Acceptance Testing', 6, 2, 5, 4),
    this.createEvent(21, 'Mobile Design Review', 6, 6, 9, 1),
    this.createEvent(22, 'Service Layer Refactoring', 6, 10, 13, 2),
    this.createEvent(23, 'Product Design Workshop', 6, 15, 18, 1),
    this.createEvent(24, 'Feature Development Sprint', 6, 15, 18, 2),
    this.createEvent(25, 'Database Migration', 6, 15, 18, 3),
    this.createEvent(26, 'Feature Validation', 6, 15, 18, 4),
    this.createEvent(27, 'Sprint Coordination', 6, 15, 18, 5),
    this.createEvent(28, 'Production Deployment', 6, 15, 18, 6),
    this.createEvent(29, 'UI Polish and Review', 6, 16, 19, 1),
    this.createEvent(30, 'Performance Verification', 6, 16, 19, 4),
    this.createEvent(31, 'Release Readiness Review', 6, 17, 20, 5),
    this.createEvent(32, 'Infrastructure Monitoring', 6, 17, 20, 6),
    this.createEvent(33, 'Deployment Preparation', 6, 22, 25, 6),

    // August to December
    this.createEvent(34, 'Documentation Sprint', 7, 3, 6, 1),
    this.createEvent(35, 'Production Monitoring', 8, 8, 11, 6),
    this.createEvent(36, 'Feature Enhancement', 9, 5, 8, 2),
    this.createEvent(37, 'Year-End Testing', 10, 4, 7, 4),
    this.createEvent(38, 'Year-End Release', 11, 15, 18, 5)
];

    public eventSettings: Record<string, any> = {
        dataSource: this.eventData
    };

    private updateZoomIndex(
        zoomLevel: string
    ): void {
        const zoomIndex: number =
            this.zoomLevels.findIndex(
                (preset: ZoomLevel): boolean =>
                    preset.key === zoomLevel
            );

        if (zoomIndex < 0) {
            return;
        }

        this.zoomLevel = zoomLevel;
        this.currentZoomIndex = zoomIndex;
    }

    public applyZoomLevel(
        index: number
    ): void {
        const preset: ZoomLevel | undefined =
            this.zoomLevels[index];

        if (!preset) {
            return;
        }

        this.currentZoomIndex = index;
        this.zoomLevel = preset.key;
    }

    public onSliderChange(
        args: SliderChangeEventArgs
    ): void {
        const index: number =
            Number(args.value);

        if (
            Number.isNaN(index) ||
            index < 0 ||
            index >= this.zoomLevels.length
        ) {
            return;
        }

        this.applyZoomLevel(index);
    }

    public onActionComplete(
        args: ActionEventArgs
    ): void {
        if (
            args.requestType !== 'zoomChange' &&
            args.requestType !== 'zoomTo'
        ) {
            return;
        }

        if (!this.scheduleObj) {
            return;
        }

        const activeZoomLevel: string | null =
            this.scheduleObj.zoomLevel;

        if (!activeZoomLevel) {
            return;
        }

        this.updateZoomIndex(activeZoomLevel);
    }
}