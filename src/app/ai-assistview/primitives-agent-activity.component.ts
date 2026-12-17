import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { AgentActivityPrimitive, ApprovalCardPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-agent-activity.html',
    styleUrls: ['primitives-agent-activity.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesAgentActivityComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-agent-activity.html', 'primitives-agent-activity.component.css'];
    }

    @ViewChild('live', { static: true }) public liveHost: ElementRef<HTMLElement>;
    @ViewChild('approval', { static: true }) public approvalHost: ElementRef<HTMLElement>;

    private live: any;
    private approval: any = null;
    private timer: number = 0;
    private failing: boolean = false;
    private readonly script: any[] = [
        { label: 'Search', status: 'Pending' },
        { label: 'Check order history', status: 'Pending' },
        { label: 'Draft the reply', status: 'Pending' }
    ];

    public ngAfterViewInit(): void {
        this.live = new AgentActivityPrimitive({
            agentName: 'Support agent', status: 'Queued', runId: 'live',
            queuePosition: 2, queueLength: 3, allowPause: true, allowStop: true, allowRetry: true,
            showSteps: true, showProgress: false, steps: this.script.slice(),
            pause: () => { this.pauseRun(); },
            resume: () => { this.resumeRun(); },
            stop: () => { this.finish('Cancelled'); },
            retry: () => { this.startFailure(); },
            review: () => { this.openApproval(this.live); }
        } as any, this.liveHost.nativeElement as any) as any;
        this.startRun(false);
    }

    public ngOnDestroy(): void {
        window.clearTimeout(this.timer);
        this.closeApproval();
        if (this.live && !this.live.isDestroyed) { this.live.destroy(); }
    }

    public restart(): void { this.startRun(false); }

    public simulateFailure(): void { this.startFailure(); }

    private startRun(fail: boolean): void {
        this.failing = fail;
        window.clearTimeout(this.timer);
        this.closeApproval();
        this.live.setProperties({
            status: 'Queued', queuePosition: 2, queueLength: 3, steps: this.script.slice(),
            startedAt: null, pausedAt: null, pausedTotalMs: 0, durationMs: null, errorText: ''
        });
        this.timer = window.setTimeout(() => { this.enterRunning(0); }, 1500);
    }

    private startFailure(): void { this.startRun(true); }

    private enterRunning(index: number): void {
        this.live.setProperties({
            status: 'Running', startedAt: this.live.startedAt || Date.now(), pausedAt: null,
            steps: this.mark(index, 'Active')
        });
        if (this.failing && index === 1) {
            this.timer = window.setTimeout(() => { this.finish('Failed'); }, 1500);
            return;
        }
        if (index === 1) {
            this.timer = window.setTimeout(() => { this.waitForApproval(); }, 1500);
            return;
        }
        this.timer = window.setTimeout(() => { this.advance(index); }, 1500);
    }

    private advance(index: number): void {
        const next: any[] = this.mark(index, 'Completed');
        if (index + 1 < next.length) {
            this.live.steps = next;
            this.live.dataBind();
            this.enterRunning(index + 1);
            return;
        }
        this.live.steps = next;
        this.finish('Completed');
    }

    private waitForApproval(): void {
        this.live.setProperties({
            status: 'Waiting', waitReason: 'Approval', steps: this.mark(1, 'Active'),
            waitMessage: 'The agent needs your approval to send the reply.'
        });
        this.openApproval(this.live);
    }

    private pauseRun(): void {
        window.clearTimeout(this.timer);
        this.live.setProperties({ status: 'Paused', pausedAt: Date.now() });
    }

    private resumeRun(): void {
        const pausedAt: number = this.live.pausedAt;
        const extra: number = pausedAt ? Date.now() - pausedAt : 0;
        this.live.setProperties({ status: 'Running', pausedAt: null, pausedTotalMs: (this.live.pausedTotalMs || 0) + extra });
        this.timer = window.setTimeout(() => { this.advance(1); }, 1500);
    }

    private finish(status: string): void {
        window.clearTimeout(this.timer);
        this.closeApproval();
        const stepsNow: any[] = status === 'Failed' ? this.mark(1, 'Failed') : this.mark(-1, null);
        this.live.setProperties({
            status: status, steps: stepsNow, pausedAt: null,
            durationMs: this.live.elapsedMs() || 1000,
            errorText: status === 'Failed' ? 'order service timed out' : ''
        });
    }

    private mark(index: number, status: string): any[] {
        const copy: any[] = [];
        const current: any[] = this.live.steps || [];
        for (let i: number = 0; i < current.length; i++) {
            copy.push({ label: current[i].label, status: i === index ? status : current[i].status });
        }
        return copy;
    }

    private openApproval(owner: any): void {
        this.closeApproval();
        const host: HTMLElement = this.approvalHost.nativeElement;
        this.approval = new ApprovalCardPrimitive({
            title: 'Send the reply', risk: 'Medium', reason: 'The agent needs your approval to send the reply.',
            args: { to: 'customer@contoso.com', subject: 'Your order' },
            preview: { type: 'Command', command: 'send-reply --order 1042' },
            decision: (args: any) => { this.resolve(owner, args); }
        } as any, host as any);
        host.hidden = false;
    }

    private resolve(owner: any, args: any): void {
        if (this.approval && !this.approval.isDestroyed) {
            this.approval.setProperties({
                state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                resolution: { decision: args.decision, by: 'Demo user', at: Date.now(), reason: args.reason }
            });
        }
        window.setTimeout(() => {
            this.closeApproval();
            if (this.live && !this.live.isDestroyed && owner === this.live) {
                if (args.decision === 'Reject') {
                    this.live.errorText = args.reason || 'The reply was rejected.';
                    this.finish('Cancelled');
                    return;
                }
                this.live.steps = this.mark(1, 'Completed');
                this.enterRunning(2);
            }
        }, 600);
    }

    private closeApproval(): void {
        if (this.approval && !this.approval.isDestroyed) {
            this.approval.destroy();
        }
        this.approval = null;
        if (this.approvalHost) { this.approvalHost.nativeElement.hidden = true; }
    }
}
