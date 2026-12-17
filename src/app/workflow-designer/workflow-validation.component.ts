import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowDefinition, WorkflowStep, WorkflowValidationMessage, WorkflowValidationResult } from '@syncfusion/ej2-workflow-designer';
import { orderAlert, brokenOrderAlert } from './data-source';

interface ValidationView {
    summary: string;
    isValid: boolean;
    items: { type: string; step: string; message: string; code: string }[];
}

function validationView(designer: WorkflowDesignerComponent): ValidationView {
    const result: WorkflowValidationResult = designer.validateWorkflow();
    const steps: WorkflowStep[] = designer.getWorkflow().workflowSteps;
    const stepNameOf = (stepId?: string): string => { const matchedStep: WorkflowStep | undefined = steps.filter((candidate: WorkflowStep) => candidate.id === stepId)[0]; return matchedStep ? (matchedStep.label || matchedStep.id || '') : ''; };
    const errors: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Error').length;
    const warnings: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Warning').length;
    const summary: string = result.isValid
        ? (warnings ? 'Ready to run, with ' + warnings + ' warning' + (warnings > 1 ? 's' : '') + '.' : 'No problems found. The workflow is ready to run.')
        : errors + ' error' + (errors > 1 ? 's' : '') + (warnings ? ' and ' + warnings + ' warning' + (warnings > 1 ? 's' : '') : '') + ' to fix before the workflow can run.';
    return {
        summary: summary,
        isValid: result.isValid,
        items: result.messages.map((validationMessage: WorkflowValidationMessage) => ({
            type: validationMessage.severity,
            step: validationMessage.stepId ? stepNameOf(validationMessage.stepId) : 'Workflow',
            message: validationMessage.message,
            code: validationMessage.code + (validationMessage.propertyPath ? ' · ' + validationMessage.propertyPath : '')
        }))
    };
}

/** Positions are authored in the JSON, so the layout helper is not applied. */
function cloneWorkflow(definition: WorkflowDefinition): WorkflowDefinition {
    return JSON.parse(JSON.stringify(definition));
}

/**
 * Workflow Validation workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'workflow-validation.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule, ButtonModule]
})
export class WorkflowValidationComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    public view: ValidationView = { summary: '', isValid: true, items: [] };

    public onNotifyRequested(args: WorkflowNotificationRequestedEventArgs): void {
        // Delivery is simulated: the step completes with what it would have sent.
        const notification: Partial<WorkflowNotification> = args.notification || {};
        args.complete({
            status: 'processed', simulated: true, channel: notification.channel || 'Email',
            recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
            message: notification.message || '', completedAtUtc: new Date().toISOString()
        });
    }

    public onCreated(): void {
        this.workflow.loadWorkflow(cloneWorkflow(brokenOrderAlert())).then(() => this.show());
    }

    public show(): void {
        this.view = validationView(this.workflow);
    }

    public loadBroken(): void {
        this.workflow.loadWorkflow(cloneWorkflow(brokenOrderAlert())).then(() => this.show());
    }

    public loadFixed(): void {
        this.workflow.loadWorkflow(cloneWorkflow(orderAlert)).then(() => this.show());
    }
}
