import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { L10n } from '@syncfusion/ej2-base';
import { localizationWorkflow } from './data-source';
import { localizationData } from './localization-data';

L10n.load(localizationData);

/**
 * Localization workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'localization.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule]
})
export class LocalizationComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;

    public onCreated(): void {
        this.workflow.loadWorkflow(localizationWorkflow());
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

}
