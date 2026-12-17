import { Component, Inject, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    ScheduleComponent,
    TimelineViewsService,
    ResizeService,
    DragAndDropService,
    GroupModel,
    EventSettingsModel,
    View,
    ActionEventArgs,
    ScheduleModule,
    TimelineViews,
    Resize,
    DragAndDrop,
    FixedRows
} from '@syncfusion/ej2-angular-schedule';
import { ToastComponent, ToastPositionModel, ToastModule } from '@syncfusion/ej2-angular-notifications';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

ScheduleComponent.Inject(TimelineViews, Resize, DragAndDrop, FixedRows);

@Component({
    // tslint:disable-next-line:component-selector
    selector: 'control-content',
    templateUrl: 'frozen-rows.html',
    styleUrls: ['frozen-rows.style.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [TimelineViewsService, ResizeService, DragAndDropService],
    standalone: true,
    imports: [ScheduleModule, ToastModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class FrozenRowsComponent {
    @ViewChild('scheduleObj') public scheduleObj: ScheduleComponent;
    @ViewChild('pinLimitToast') public pinLimitToast: ToastComponent;

    public currentView: View = 'TimelineWeek';
    public toastPosition: ToastPositionModel = { X: 'Right', Y: 'Top' };

    /* 20 realistic team members. Managers and leads default to pinned. */
    public members: Record<string, any>[] = [
        { id: 1, text: 'Amelia Watson', designation: 'Engineering Manager', color: '#ea7a57', fixed: true },
        { id: 2, text: 'Daniel Carter', designation: 'Delivery Lead', color: '#357cd2', fixed: true },
        { id: 3, text: 'Sophia Reynolds', designation: 'Product Manager', color: '#7fa900', fixed: false },
        { id: 4, text: 'Liam Foster', designation: 'Tech Lead', color: '#df5286', fixed: false },
        { id: 5, text: 'Olivia Bennett', designation: 'Senior Developer', color: '#00bdae', fixed: false },
        { id: 6, text: 'Noah Mitchell', designation: 'Senior Developer', color: '#fec200', fixed: false },
        { id: 7, text: 'Emma Collins', designation: 'Developer', color: '#5978ee', fixed: false },
        { id: 8, text: 'Ethan Brooks', designation: 'Developer', color: '#1aaa55', fixed: false },
        { id: 9, text: 'Ava Morgan', designation: 'Developer', color: '#865fcf', fixed: false },
        { id: 10, text: 'Lucy Hayes', designation: 'QA Lead', color: '#f57f17', fixed: false },
        { id: 11, text: 'Mason Clark', designation: 'QA Engineer', color: '#cb6bb2', fixed: false },
        { id: 12, text: 'Isla Turner', designation: 'UX Designer', color: '#56ca85', fixed: false },
        { id: 13, text: 'Leo Parker', designation: 'UX Designer', color: '#e91e63', fixed: false },
        { id: 14, text: 'Chloe Diaz', designation: 'Scrum Master', color: '#00bcd4', fixed: false },
        { id: 15, text: 'Henry Walsh', designation: 'DevOps Engineer', color: '#ff9800', fixed: false },
        { id: 16, text: 'Grace Simmons', designation: 'Business Analyst', color: '#9c27b0', fixed: false },
        { id: 17, text: 'Oscar Reed', designation: 'Support Engineer', color: '#3f51b5', fixed: false },
        { id: 18, text: 'Ruby Nash', designation: 'Developer', color: '#8bc34a', fixed: false },
        { id: 19, text: 'Aiden Cole', designation: 'Developer', color: '#ff5722', fixed: false },
        { id: 20, text: 'Zoe Ellis', designation: 'Intern', color: '#795548', fixed: false }
    ];

    /* Monday of the current week — the sample always shows live data. */
    public weekStart: Date = (function () {
        const t = new Date();
        return new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay() + 6) % 7));
    })();

    public selectedDate: Date = new Date(this.weekStart);

    /* Shared fixedRows configuration used at the Scheduler group level */
    public fixedRowsCfg: Record<string, any> = {
        enable: true,
        showSeparator: true
    };

    public group: GroupModel = {
        resources: ['Members'],
        fixedRows: this.fixedRowsCfg
    } as any;

    private primaryBlocks = [
        { subject: 'Sprint Planning', roles: ['Engineering Manager', 'Delivery Lead', 'Product Manager', 'Tech Lead', 'Scrum Master'] },
        { subject: 'Architecture Review', roles: ['Engineering Manager', 'Tech Lead', 'Senior Developer'] },
        { subject: 'Feature Development', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'Code Review & Refactoring', roles: ['Senior Developer', 'Developer'] },
        { subject: 'QA Regression Suite', roles: ['QA Lead', 'QA Engineer'] },
        { subject: 'UX Design Sprint', roles: ['UX Designer'] },
        { subject: 'Release Readiness', roles: ['Engineering Manager', 'Delivery Lead', 'QA Lead', 'DevOps Engineer'] },
        { subject: 'CI/CD Pipeline Optimization', roles: ['DevOps Engineer'] },
        { subject: 'Client Demos & Feedback', roles: ['Product Manager', 'Business Analyst'] },
        { subject: 'Scrum Ceremonies', roles: ['Scrum Master'] },
        { subject: 'Support Queue Triage', roles: ['Support Engineer'] },
        { subject: 'Production Deployment', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Performance Tuning', roles: ['Senior Developer', 'QA Engineer'] },
        { subject: 'Research Spike', roles: ['Developer'] },
        { subject: 'Stakeholder Sync', roles: ['Engineering Manager', 'Product Manager', 'Business Analyst'] },
        { subject: 'Mentoring & Onboarding', roles: ['Tech Lead', 'Senior Developer', 'Intern'] },
        { subject: 'Security Audit & Compliance', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Design Review Session', roles: ['UX Designer', 'Product Manager'] },
        { subject: 'Bug Triage', roles: ['QA Lead', 'Developer'] },
        { subject: 'Tech Debt Analysis', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'User Story Mapping', roles: ['Product Manager', 'Scrum Master', 'Business Analyst'] },
        { subject: 'API Gateway Migration', roles: ['Senior Developer', 'DevOps Engineer'] },
        { subject: 'Accessibility Audit', roles: ['UX Designer', 'QA Engineer'] },
        { subject: 'Database Optimization', roles: ['Senior Developer', 'Developer', 'QA Engineer'] }
    ];

    private dayPatterns = [
        [4.5, 5], [5, 4.5], [3, 3.5, 3], [6, 3.5],
        [3.5, 6], [4, 5.5], [5.5, 4], [3, 3, 3.5]
    ];

    public eventSettings: EventSettingsModel = {
        dataSource: this.buildAppointments()
    };

    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        if (sourceFiles) {
            sourceFiles.files = ['frozen-rows.style.css'];
        }
    }

    private getMemberBlocks(designation: string): any[] {
        return this.primaryBlocks.filter(function (b) {
            return b.roles.indexOf(designation) !== -1;
        });
    }

    private buildAppointments(): Record<string, any>[] {
        const appointments: Record<string, any>[] = [];
        let id = 1;

        for (let m = 0; m < this.members.length; m++) {
            const member = this.members[m];
            const pool = this.getMemberBlocks(member.designation);

            for (let day = 0; day < 5; day++) {
                const dayDate = new Date(this.weekStart);
                dayDate.setDate(this.weekStart.getDate() + day);

                /* Different pattern for each member-day combination. */
                const patternIdx = (member.id * 7 + day * 13) % this.dayPatterns.length;
                const pattern = this.dayPatterns[patternIdx];
                let cursor = 9;

                for (let slot = 0; slot < pattern.length; slot++) {
                    const duration = pattern[slot];
                    const block = pool.length > 0 ?
                        pool[(member.id * 3 + day * 5 + slot * 7) % pool.length] :
                        { subject: 'Focus Time', roles: [] };
                    const start = new Date(dayDate);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    appointments.push({
                        Id: id++,
                        Subject: block.subject,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 60 * 60 * 1000),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5;
                }
            }
        }
        return appointments;
    }

    public togglePin(event: MouseEvent | KeyboardEvent, data: any): void {
        event.stopPropagation();
        event.preventDefault();
        if (data.isFixed && data.unpin) {
            data.unpin();
        } else if (!data.isFixed && data.pin) {
            data.pin();
        }
    }

    public onKeydown(event: KeyboardEvent, data: any): void {
        if (event.key === 'Enter' || event.key === ' ' || event.keyCode === 13 || event.keyCode === 32) {
            this.togglePin(event, data);
        }
    }

    public onActionBegin(args: ActionEventArgs): void {
        if (args.requestType === 'resourceFix') {
            const fixedCount = (this.scheduleObj as any).fixedRowsModule ?
                (this.scheduleObj as any).fixedRowsModule.getFixedResources().length : 0;
            if (fixedCount >= 3) {
                args.cancel = true;
                if (this.pinLimitToast) {
                    this.pinLimitToast.show({
                        title: 'Resource limit reached',
                        content: 'Maximum of 3 resources can be pinned.'
                    });
                }
            }
        }
    }
}
