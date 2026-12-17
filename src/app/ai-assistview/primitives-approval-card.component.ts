import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject } from '@angular/core';
import { ApprovalCardPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-approval-card.html',
    styleUrls: ['primitives-approval-card.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true
})
export class PrimitivesApprovalCardComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['primitives-approval-card.html', 'primitives-approval-card.component.css'];
    }

    @ViewChild('email', { static: true }) public emailHost: ElementRef<HTMLElement>;
    private email: any;
    private timers: number[] = [];

    public ngAfterViewInit(): void {
        // 1. Send email: Fields preview and Fields edit, Medium risk, Approve label "Send".
        this.email = new ApprovalCardPrimitive({
            title: 'Send email', subtitle: 'Support agent', risk: 'Medium', approveText: 'Send',
            reason: 'The customer asked for a refund confirmation.',
            affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
            args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.\n\nBest regards' },
            preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
            edit: (args: any) => {
                if (args.action === 'Apply' && !args.cancel && this.email.affectedItems && this.email.affectedItems[0]) {
                    this.email.affectedItems[0].label = String(args.args.to);
                }
            },
            editMode: 'Fields',
            editableFields: [
                { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
                { key: 'subject', label: 'Subject', required: true },
                { key: 'body', label: 'Body', type: 'MultilineText' }
            ],
            resolvedText: { Approved: 'Sent' },
            decision: (args: any) => { this.backend(this.email, args); }
        } as any, this.emailHost.nativeElement as any);
    }

    public ngOnDestroy(): void {
        this.timers.forEach((id: number) => window.clearTimeout(id));
        if (this.email && !this.email.isDestroyed) { this.email.destroy(); }
    }

    // Simulates the backend: after a short delay, records the decision on the card.
    private backend(card: any, args: any): void {
        this.timers.push(window.setTimeout(() => {
            if (card.isDestroyed) {
                return;
            }
            card.setProperties({
                state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
            });
        }, 900));
    }
}
