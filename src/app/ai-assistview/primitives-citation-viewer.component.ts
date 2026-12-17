import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { CitationViewerPrimitive } from '@syncfusion/ej2-angular-interactive-chat';
import { citationSources } from './primitives-data';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-citation-viewer.html',
    styleUrls: ['primitives-citation-viewer.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesCitationViewerComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-citation-viewer.html', 'primitives-citation-viewer.component.css', 'primitives-data.ts'];
    }

    @ViewChild('answer', { static: true }) public answerHost: ElementRef<HTMLElement>;

    public ngAfterViewInit(): void {
        const answer: HTMLElement = this.answerHost.nativeElement;
        answer.innerHTML = 'Returns are accepted within 30 days of purchase. Opened items receive store credit [1][2]. ' +
            'Keep the receipt, note the restocking fee and ship the item back [3] within the window.';
        (CitationViewerPrimitive as any).attach(answer, citationSources, { showMetadata: false });
    }

    public ngOnDestroy(): void {
        this.answerHost.nativeElement.innerHTML = '';
    }
}
