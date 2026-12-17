import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowConnection, WorkflowConnectionType, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowStep, WorkflowStepAppearance } from '@syncfusion/ej2-workflow-designer';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { stepDefaultsWorkflow } from './data-source';

/** Step defaults: a vibrant palette with dark text on light fills. */
const DEFAULT_KINDS: { match: (t: string | undefined) => boolean; fill: string; stroke: string }[] = [
    { match: (t: string | undefined) => /Trigger$/.test(t || ''), fill: '#e8f0ff', stroke: '#3d5afe' },
    { match: (t: string | undefined) => t === 'ApiRequest', fill: '#e0f7fa', stroke: '#00acc1' },
    { match: (t: string | undefined) => t === 'Condition' || t === 'Switch', fill: '#fff3e0', stroke: '#fb8c00' },
    { match: (t: string | undefined) => t === 'Notify', fill: '#fce4f3', stroke: '#d81b9a' },
    { match: (t: string | undefined) => t === 'End', fill: '#ede7f6', stroke: '#5e35b1' }
];

const NEUTRAL_DEFAULT: WorkflowStepAppearance = { fill: '#f3e8ff', strokeColor: '#5e35b1', strokeWidth: 2, textColor: '#1f1147' };

const CONNECTOR_COLOR: string = '#7e57c2';

function stepDefaultsFor(colorByKind: boolean): (step: WorkflowStep) => WorkflowStep {
    return (step: WorkflowStep): WorkflowStep => {
        step.size = { width: 180, height: 76 };
        const kind = DEFAULT_KINDS.filter((defaultKind) => defaultKind.match(step.stepType))[0];
        step.appearance = colorByKind && kind ? { fill: kind.fill, strokeColor: kind.stroke, strokeWidth: 2, textColor: '#1f1147' } : NEUTRAL_DEFAULT;
        // Run states: running is magenta, completed is indigo, failed is amber.
        step.stateAppearance = {
            running: { fill: '#ffeffb', strokeColor: '#eb25d1', strokeWidth: 2, textColor: '#4a0b40' },
            completed: { fill: '#e8eaff', strokeColor: '#2a2fc7', strokeWidth: 2, textColor: '#10125c' },
            failed: { fill: '#fff1c2', strokeColor: '#b36b00', strokeWidth: 3, textColor: '#3d2400' }
        };
        return step;
    };
}

function connectionDefaultsFor(connectionType: WorkflowConnectionType): (connection: WorkflowConnection) => WorkflowConnection {
    return (connection: WorkflowConnection): WorkflowConnection => {
        const port: string = String(connection.sourcePort || '');
        connection.type = connectionType;
        connection.targetDecorator = 'Arrow';
        connection.style = port === 'false' ? { strokeColor: CONNECTOR_COLOR, strokeWidth: 2, strokeDashArray: '6 4' }
            : { strokeColor: CONNECTOR_COLOR, strokeWidth: 2 };
        // A completed connection turns indigo and thicker while the run moves through it.
        connection.successStyle = { strokeColor: '#2a2fc7', strokeWidth: 4 };
        return connection;
    };
}

/**
 * Step and Connection Defaults workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'step-and-connection-defaults.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule, DropDownListModule, CheckBoxModule]
})
export class StepAndConnectionDefaultsComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    public connectionTypes: WorkflowConnectionType[] = ['Orthogonal', 'Straight', 'Bezier'];
    public getStepDefaults: (step: WorkflowStep) => WorkflowStep = stepDefaultsFor(true);
    public getConnectionDefaults: (connection: WorkflowConnection) => WorkflowConnection = connectionDefaultsFor('Orthogonal');
    private connectionType: WorkflowConnectionType = 'Orthogonal';
    private colorByKind: boolean = true;

    public onCreated(): void {
        this.workflow.loadWorkflow(stepDefaultsWorkflow());
    }

    public reapply(): void {
        // Changing a callback re-applies it: values from the previous callback are replaced, values set on items are kept.
        this.workflow.getStepDefaults = stepDefaultsFor(this.colorByKind);
        this.workflow.getConnectionDefaults = connectionDefaultsFor(this.connectionType);
        this.workflow.dataBind();
    }

    public typeChanged(changeArgs: { value: WorkflowConnectionType }): void {
        this.connectionType = changeArgs.value;
        this.reapply();
    }

    public colorChanged(changeArgs: { checked: boolean }): void {
        this.colorByKind = changeArgs.checked;
        this.reapply();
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
