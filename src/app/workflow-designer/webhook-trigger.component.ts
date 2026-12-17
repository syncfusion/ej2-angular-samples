import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowWebhookTriggerMessage } from '@syncfusion/ej2-workflow-designer';
import { TextBoxComponent, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { webhookWorkflow } from './data-source';

/** Reads the JSON payload and builds the message that stands in for the backend. */
function buildWebhookMessage(body: Object): WorkflowWebhookTriggerMessage {
    return {
        workflowId: 'order-webhook', triggerId: 'OrderCreated', payload: body, authenticated: true
    };
}

const WEBHOOK_PAYLOAD: string = '{\n  "orderId": "ORD-1042",\n  "region": "EU",\n  "total": 129.5\n}';

/**
 * Webhook Trigger workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'webhook-trigger.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule, TextBoxModule, ButtonModule]
})
export class WebhookTriggerComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    @ViewChild('payloadBox') public payloadBox: TextBoxComponent;
    public payload: string = WEBHOOK_PAYLOAD;

    public onCreated(): void {
        this.workflow.loadWorkflow(webhookWorkflow());
    }

    public onNotifyRequested(args: WorkflowNotificationRequestedEventArgs): void {
        // Delivery is simulated: the step completes with what it would have sent.
        const notification: Partial<WorkflowNotification> = args.notification || {};
        args.complete({
            status: 'processed', simulated: true, channel: notification.channel || 'Email',
            recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
            message: notification.message || '', completedAtUtc: new Date().toISOString()
        });
    }


    public sendWebhook(): void {
        let body: Object;
        const group: HTMLElement | null = this.payloadBox.element ? this.payloadBox.element.parentElement : null;
        try {
            body = JSON.parse(String(this.payloadBox.value || ''));
        } catch (error) {
            if (group) {
                group.classList.add('e-error');
            }
            return;
        }
        if (group) {
            group.classList.remove('e-error');
        }
        const message: WorkflowWebhookTriggerMessage = buildWebhookMessage(body);
        this.workflow.triggerWebhook(message).catch(() => undefined);
    }
}
