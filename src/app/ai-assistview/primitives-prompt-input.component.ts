import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { PromptInputPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-prompt-input.html',
    styleUrls: ['primitives-prompt-input.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [CommonModule]
})
export class PrimitivesPromptInputComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'primitives-prompt-input.html',
            'primitives-prompt-input.component.css'
        ];
    }

    @ViewChild('thread', { static: true }) public threadEl: ElementRef<HTMLElement>;
    @ViewChild('empty', { static: true }) public emptyEl: ElementRef<HTMLElement>;
    @ViewChild('prompt', { static: true }) public promptHost: ElementRef<HTMLElement>;

    private prompt: any;
    private replyTimer: number = 0;
    private tickers: number[] = [];
    private timeouts: number[] = [];
    private readonly sampleReply: string = 'Here is a short summary. APAC grew fastest this quarter, North America stayed on plan and LATAM ' +
        'fell short of its target. I can break it down by month or by product line if that helps.';

    public ngAfterViewInit(): void {
        this.prompt = new PromptInputPrimitive({
            placeholder: 'Ask about this quarter\'s numbers',
            mode: 'Multi',
            minRows: 2,
            allowAttachments: true,
            allowedTypes: 'image/*,.pdf,.xlsx,.csv',
            maxAttachments: 5,
            maxFileSize: 5242880,
            showCounter: true,
            maxLength: 400,
            beforeSend: (args: any) => {
                const names: string = args.payload.attachments.map((item: any) => item.name).join(', ');
                this.addMessage('user', args.payload.text, names ? 'Attached: ' + names : '');
                this.prompt.status = 'Submitted';
                this.timeouts.push(window.setTimeout(() => { this.streamReply(); }, 400));
            },
            beforeStop: () => {
                window.clearInterval(this.replyTimer);
                this.prompt.status = 'Ready';
            },
            attachmentAdd: (args: any) => {
                args.attachment.status = 'Uploading';
                args.attachment.progress = 0;
                const id: string = args.attachment.id;
                let progress: number = 0;
                const ticker: number = window.setInterval(() => {
                    progress += 20;
                    if (!this.prompt.attachments.some((item: any) => item.id === id)) {
                        window.clearInterval(ticker);
                    } else if (progress >= 100) {
                        window.clearInterval(ticker);
                        this.prompt.updateAttachment(id, { status: 'Ready', progress: 100 });
                    } else {
                        this.prompt.updateAttachment(id, { status: 'Uploading', progress: progress });
                    }
                }, 300);
                this.tickers.push(ticker);
            }
        } as any);
        this.prompt.appendTo(this.promptHost.nativeElement);
    }

    public ngOnDestroy(): void {
        window.clearInterval(this.replyTimer);
        this.tickers.forEach((id: number) => window.clearInterval(id));
        this.timeouts.forEach((id: number) => window.clearTimeout(id));
        if (this.prompt && !this.prompt.isDestroyed) { this.prompt.destroy(); }
    }

    private addMessage(role: string, text: string, meta?: string): HTMLElement {
        const empty: HTMLElement = this.emptyEl.nativeElement;
        if (empty.parentNode) {
            empty.parentNode.removeChild(empty);
        }
        const thread: HTMLElement = this.threadEl.nativeElement;
        const message: HTMLElement = document.createElement('div');
        message.className = 'demo-msg';
        message.setAttribute('data-role', role);
        message.textContent = text;
        if (meta) {
            const small: HTMLElement = document.createElement('small');
            small.textContent = meta;
            message.appendChild(small);
        }
        thread.appendChild(message);
        thread.scrollTop = thread.scrollHeight;
        return message;
    }

    private streamReply(): void {
        window.clearInterval(this.replyTimer);
        const words: string[] = this.sampleReply.split(' ');
        const message: HTMLElement = this.addMessage('assistant', '');
        let shown: number = 0;
        this.prompt.status = 'Streaming';
        this.replyTimer = window.setInterval(() => {
            shown++;
            message.textContent = words.slice(0, shown).join(' ');
            this.threadEl.nativeElement.scrollTop = this.threadEl.nativeElement.scrollHeight;
            if (shown >= words.length) {
                window.clearInterval(this.replyTimer);
                this.prompt.status = 'Ready';
            }
        }, 70);
    }
}
