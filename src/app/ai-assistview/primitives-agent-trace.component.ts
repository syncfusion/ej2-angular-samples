import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { AgentTracePrimitive } from '@syncfusion/ej2-angular-interactive-chat';
import { supportTrace } from './primitives-data';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-agent-trace.html',
    styleUrls: ['primitives-agent-trace.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesAgentTraceComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-agent-trace.html', 'primitives-agent-trace.component.css', 'primitives-data.ts'];
    }

    @ViewChild('completed', { static: true }) public completedHost: ElementRef<HTMLElement>;
    private trace: any;

    public ngAfterViewInit(): void {
        this.trace = new AgentTracePrimitive({ traceId: 'support-1', title: 'Support agent run', spans: supportTrace() } as any,
            this.completedHost.nativeElement as any);
    }

    public ngOnDestroy(): void {
        if (this.trace && !this.trace.isDestroyed) { this.trace.destroy(); }
    }
}
