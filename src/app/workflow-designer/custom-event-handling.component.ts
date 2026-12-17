import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowCustomStepRequestedEventArgs, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { CUSTOM_STEP_COLLECTION, hostEventWorkflow } from './data-source';

/** The input the onboarding Custom steps receive. */
interface OnboardingInput { company?: string; plan?: string; accountId?: string; }

/** Host event handling */
let nextAccount: number = 5101;

function onboardingActions(args: WorkflowCustomStepRequestedEventArgs): void {
    const props = args.step.props || {};
    const input: OnboardingInput = (props.input || {}) as OnboardingInput;
    const actionType: string = String(props.actionType || '');
    // A real application would call its own services here.
    window.setTimeout(() => {
        if (actionType === 'accounts.create') {
            args.complete({ accountId: 'ACC-' + (nextAccount++), company: input.company, plan: input.plan });
        } else if (actionType === 'workspaces.create') {
            args.complete({ url: 'https://app.contoso.example/w/' + String(input.accountId).toLowerCase() });
        } else {
            args.fail(new Error('No host action named "' + actionType + '".'));
        }
    }, 400);
}

/**
 * Custom Event Handling workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'custom-event-handling.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule]
})
export class CustomEventHandlingComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    public stepPaletteSettings: Object = CUSTOM_STEP_COLLECTION;

    public onCreated(): void {
        this.workflow.loadWorkflow(hostEventWorkflow());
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

    public onCustomExecutionRequested(args: WorkflowCustomStepRequestedEventArgs): void {
        onboardingActions(args);
    }
}
