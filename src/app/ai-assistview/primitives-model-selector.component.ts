import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { ModelSelectorPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-model-selector.html',
    styleUrls: ['primitives-model-selector.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesModelSelectorComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-model-selector.html', 'primitives-model-selector.component.css'];
    }

    @ViewChild('prompt', { static: true }) public promptEl: ElementRef<HTMLTextAreaElement>;
    @ViewChild('model', { static: true }) public modelHost: ElementRef<HTMLElement>;
    private selector: any;

    public ngAfterViewInit(): void {
        this.selector = new ModelSelectorPrimitive({
            models: [
                { id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced', thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
                { id: 'opus', name: 'Claude Opus', info: 'Most capable', thinkingLevels: ['Low', 'High'] }
            ],
            value: 'sonnet',
            thinking: 'Med'
        } as any);
        this.selector.appendTo(this.modelHost.nativeElement);
    }

    public ngOnDestroy(): void {
        if (this.selector && !this.selector.isDestroyed) { this.selector.destroy(); }
    }

    public onSend(): void {
        this.promptEl.nativeElement.value = '';
    }
}
