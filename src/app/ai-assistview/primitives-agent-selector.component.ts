import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { AgentSelectorPrimitive, ModelSelectorPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-agent-selector.html',
    styleUrls: ['primitives-agent-selector.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesAgentSelectorComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-agent-selector.html', 'primitives-agent-selector.component.css'];
    }

    @ViewChild('prompt', { static: true }) public promptEl: ElementRef<HTMLTextAreaElement>;
    @ViewChild('agent', { static: true }) public agentHost: ElementRef<HTMLElement>;
    @ViewChild('model', { static: true }) public modelHost: ElementRef<HTMLElement>;
    private agents: any;
    private modelSelector: any;

    public ngAfterViewInit(): void {
        this.agents = new AgentSelectorPrimitive({
            agents: [
                { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
                { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus',
                    capabilities: ['Web search', 'Files', 'Charts'] },
                { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy',
                    availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
            ],
            value: 'general'
        } as any);
        this.agents.appendTo(this.agentHost.nativeElement);

        this.modelSelector = new ModelSelectorPrimitive({
            models: [{ id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced' }, { id: 'opus', name: 'Claude Opus', info: 'Most capable' }],
            value: 'sonnet'
        } as any);
        this.modelSelector.appendTo(this.modelHost.nativeElement);
    }

    public ngOnDestroy(): void {
        if (this.agents && !this.agents.isDestroyed) { this.agents.destroy(); }
        if (this.modelSelector && !this.modelSelector.isDestroyed) { this.modelSelector.destroy(); }
    }

    public onSend(): void {
        this.promptEl.nativeElement.value = '';
    }
}
