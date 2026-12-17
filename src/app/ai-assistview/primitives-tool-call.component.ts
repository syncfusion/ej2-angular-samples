import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { ToolCallPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-tool-call.html',
    styleUrls: ['primitives-tool-call.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesToolCallComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-tool-call.html', 'primitives-tool-call.component.css'];
    }

    @ViewChild('live', { static: true }) public liveHost: ElementRef<HTMLElement>;
    @ViewChild('errorCall', { static: true }) public errorHost: ElementRef<HTMLElement>;
    @ViewChild('deniedCall', { static: true }) public deniedHost: ElementRef<HTMLElement>;
    @ViewChild('gallery', { static: true }) public galleryHost: ElementRef<HTMLElement>;

    private live: any;
    private timers: number[] = [];
    private others: any[] = [];
    private readonly input: any = {
        database: 'analytics',
        query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3',
        apiKey: 'demo-key-value'
    };
    private readonly message: string = 'This tool will execute a query on the production database.';
    private readonly rows: any[] = [
        { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
        { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
        { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
    ];
    private readonly statuses: string[] = ['Pending', 'AwaitingApproval', 'Responded', 'Running', 'Completed', 'Error', 'Denied', 'Cancelled'];

    public ngAfterViewInit(): void {
        // Gallery: one card per status, each with toolName 'database_query'.
        this.statuses.forEach((status: string) => {
            const host: HTMLElement = document.createElement('div');
            this.galleryHost.nativeElement.appendChild(host);
            this.others.push(new ToolCallPrimitive({
                toolName: 'database_query',
                status: status,
                input: status === 'Pending' ? null : this.input,
                approval: {
                    id: 'gallery-' + status, message: this.message,
                    approved: status === 'Denied' ? false : (status === 'Pending' || status === 'AwaitingApproval' ? null : true)
                },
                output: status === 'Completed' ? this.rows : null,
                errorText: status === 'Error' ? 'Connection timeout: Unable to reach database server' : '',
                progressText: status === 'Running' ? 'Querying users' : '',
                durationMs: status === 'Completed' ? 1240 : null
            } as any, host as any));
        });

        // Error and Denied cards.
        this.others.push(new ToolCallPrimitive({
            toolName: 'database_query', status: 'Error', input: this.input, errorText: 'Connection timeout: Unable to reach database server',
            approval: { approved: true }, allowRetry: true, expanded: true
        } as any, this.errorHost.nativeElement as any));
        this.others.push(new ToolCallPrimitive({
            toolName: 'database_query', status: 'Denied', input: this.input, expanded: true,
            approval: { id: 'denied-1', approved: false, reason: 'Query could impact production performance' }
        } as any, this.deniedHost.nativeElement as any));

        this.startFlow();
    }

    public ngOnDestroy(): void {
        this.timers.forEach((id: number) => window.clearTimeout(id));
        this.timers = [];
        if (this.live && !this.live.isDestroyed) { this.live.destroy(); }
        this.others.forEach((card: any) => { if (card && !card.isDestroyed) { card.destroy(); } });
        this.others = [];
    }

    public startFlow(): void {
        this.timers.forEach((id: number) => window.clearTimeout(id));
        this.timers = [];
        if (this.live && !this.live.isDestroyed) {
            this.live.destroy();
        }
        this.live = new ToolCallPrimitive({
            toolName: 'database_query',
            serverName: 'mcp-postgres',
            status: 'Pending',
            allowCancel: true,
            approvalResponse: (args: any) => { this.onApprovalResponse(args); },
            cancel: () => {
                this.live.setProperties({ status: 'Cancelled', durationMs: this.live.startedAt ? Date.now() - this.live.startedAt : null });
            }
        } as any, this.liveHost.nativeElement as any);
        // The input streams in, then the backend asks for approval.
        this.later(600, () => { this.live.setProperties({ input: this.input }); });
        this.later(1400, () => { this.live.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: this.message } }); });
    }

    private later(ms: number, action: () => void): void {
        this.timers.push(window.setTimeout(action, ms));
    }

    private onApprovalResponse(args: any): void {
        if (!args.approved) {
            this.live.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
            return;
        }
        this.live.setProperties({ approval: { approved: true }, status: 'Responded' });
        this.later(500, () => { this.live.setProperties({ status: 'Running', startedAt: Date.now(), progress: 0, progressText: 'Querying users' }); });
        this.later(1100, () => { this.live.setProperties({ progress: 45 }); });
        this.later(1700, () => { this.live.setProperties({ progress: 90 }); });
        this.later(2300, () => {
            this.live.setProperties({
                status: 'Completed', output: this.rows, resultSummary: '3 rows', durationMs: Date.now() - this.live.startedAt, progress: null, progressText: ''
            });
        });
    }
}
