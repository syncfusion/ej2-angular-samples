import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowSelectionChangedEventArgs, WorkflowStep, WorkflowStepState, WorkflowStepTemplateArgs } from '@syncfusion/ej2-workflow-designer';
import { stepTemplateWorkflow } from './data-source';

/** The step props the template reads for its detail line. */
interface StepDetailProps {
    fields: { label?: string }[]; method: string; url: string; conditions: object[]; channel: string; to: string;
}

/** Label, colour and icon path the template draws for each step type. */
interface StepKind { label: string; tint: string; icon: string; }

interface TemplateState { style: TemplateStyle; selectedId: string; }

type TemplateStyle = 'Card' | 'Badge';

/** Notify steps: delivery is simulated. The step completes with what it would have sent. */
function simulatedNotify(args: WorkflowNotificationRequestedEventArgs): void {
    const notification: Partial<WorkflowNotification> = args.notification || {};
    args.complete({
        status: 'processed', simulated: true, channel: notification.channel || 'Email',
        recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
        message: notification.message || '', completedAtUtc: new Date().toISOString()
    });
}

const KINDS: { [type: string]: StepKind } = {
    FormInputTrigger: { label: 'Form trigger', tint: '#6d28d9', icon: 'M5 3h14v18H5V3Zm3 4v2h8V7H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z' },
    ApiRequest: { label: 'API request', tint: '#1d4ed8', icon: 'M4 5c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3Zm0 5v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4c-1.74 1.22-4.67 2-8 2s-6.26-.78-8-2Zm0 9v-3c1.74 1.22 4.67 2 8 2s6.26-.78 8-2v3c0 1.66-3.58 3-8 3s-8-1.34-8-3Z' },
    Condition: { label: 'Condition', tint: '#b45309', icon: 'M7 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm10 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM7 9v2c0 3.31 2.69 6 6 6h1v2h-1c-4.42 0-8-3.58-8-8V9h2Zm10-6a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z' },
    Notify: { label: 'Notification', tint: '#0f766e', icon: 'M3 5h18v14H3V5Zm2 2v.35l7 4.38 7-4.38V7l-7 4.38L5 7Z' },
    End: { label: 'End', tint: '#475569', icon: 'M6 6h12v12H6V6Z' }
};

const STATE_TEXT: { [state: string]: string } = { Completed: 'Completed', Running: 'Running', Failed: 'Failed' };

const CHECK_PATH = 'M9.2 16.4 4.8 12l1.8-1.8 2.6 2.6 8.2-8.2 1.8 1.8-10 10Z';

function detailOf(step: WorkflowStep): string {
    const props = (step.props || {}) as Partial<StepDetailProps>;
    switch (step.stepType) {
        case 'FormInputTrigger': return (props.fields || []).map((field: { label?: string }) => field.label).join(', ');
        case 'ApiRequest': return (props.method || '') + ' ' + (props.url || '').replace(/^https?:\/\//, '');
        case 'Condition': return (props.conditions || []).length + ' rule(s)';
        case 'Notify': return (props.channel || '') + (props.to ? ' · ' + props.to : '');
        default: return '';
    }
}

function svgIcon(path: string): string {
    return '<svg class="tpl-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '" fill="currentColor"></path></svg>';
}

function textPart(className: string, text: string): HTMLElement {
    const element: HTMLElement = document.createElement('div');
    element.className = className;
    element.textContent = text; // step names come from user data
    return element;
}

function cardTemplate(step: WorkflowStep, state: WorkflowStepState, kind: StepKind, selected: boolean): HTMLElement {
    const card: HTMLElement = document.createElement('div');
    card.className = 'tpl-card tpl-card--' + state.toLowerCase() + (selected ? ' tpl-card--selected' : '');
    card.style.setProperty('--tpl-tint', kind.tint);
    card.appendChild(textPart('tpl-card-kind', kind.label));
    card.appendChild(textPart('tpl-card-name', step.label || step.id || ''));
    card.appendChild(textPart('tpl-card-detail', detailOf(step)));
    card.appendChild(textPart('tpl-card-state', STATE_TEXT[state] || 'Not run yet'));
    return card;
}

function badgeTemplate(step: WorkflowStep, state: WorkflowStepState, kind: StepKind, selected: boolean): HTMLElement {
    const host: HTMLElement = document.createElement('div');
    host.className = 'tpl-badge tpl-badge--' + state.toLowerCase() + (selected ? ' tpl-badge--selected' : '');
    host.style.setProperty('--tpl-tint', kind.tint);
    host.setAttribute('aria-label', (step.label || step.id || '') + ', ' + kind.label + ', ' + (STATE_TEXT[state] || 'not run'));
    const shape: HTMLElement = document.createElement('div');
    shape.className = 'tpl-badge-shape';
    shape.innerHTML = '<span class="tpl-badge-icon">' + svgIcon(kind.icon) + '</span>' +
        (state === 'Running' ? '<span class="tpl-badge-orbit"><i></i></span>' : '') +
        (state === 'Completed' ? '<span class="tpl-badge-result">' + svgIcon(CHECK_PATH) + '</span>' : '');
    host.appendChild(shape);
    const badgeCopy: HTMLElement = document.createElement('div');
    badgeCopy.className = 'tpl-badge-copy';
    badgeCopy.appendChild(textPart('tpl-badge-kind', kind.label));
    badgeCopy.appendChild(textPart('tpl-badge-name', step.label || step.id || ''));
    host.appendChild(badgeCopy);
    return host;
}

/** Draws one step. The template state is read on every draw, so a style switch only needs a refresh. */
function createStepTemplate(state: TemplateState): (args: WorkflowStepTemplateArgs) => HTMLElement {
    return (args: WorkflowStepTemplateArgs): HTMLElement => {
        const step: WorkflowStep = args.step;
        const kind: StepKind = KINDS[step.stepType || ''] || { label: step.stepType || '', tint: '#475569', icon: KINDS.End.icon };
        const runState: WorkflowStepState = args.state || 'Idle';
        const selected: boolean = step.id === state.selectedId;
        return state.style === 'Badge' ? badgeTemplate(step, runState, kind, selected) : cardTemplate(step, runState, kind, selected);
    };
}

/** Redraws the steps that lost and gained the selection. Returns the new selected step id. */
function refreshSelection(designer: WorkflowDesignerComponent, state: TemplateState, args: WorkflowSelectionChangedEventArgs): void {
    const previous: string = state.selectedId;
    const selected = args.selectedItem as WorkflowStep | null | undefined;
    state.selectedId = selected && selected.stepType ? String(selected.id) : '';
    [previous, state.selectedId].filter((stepId: string, position: number, stepIds: string[]) => stepId && stepIds.indexOf(stepId) === position)
        .forEach((stepId: string) => designer.refreshStepTemplate(stepId));
}

/** Palette steps match the card size in Detail Card style; Icon Badge keeps the designer's default step style. */
function stepTemplateDefaultsFor(style: TemplateStyle): ((step: WorkflowStep) => WorkflowStep) | undefined {
    return style === 'Card' ? (step: WorkflowStep): WorkflowStep => { step.size = { width: 200, height: 100 }; return step; } : undefined;
}

/** Switches the template style on the existing steps, without reloading the workflow. */
function applyTemplateStyle(designer: WorkflowDesignerComponent, state: TemplateState, style: TemplateStyle): void {
    state.style = style;
    designer.getStepDefaults = stepTemplateDefaultsFor(style) as (step: WorkflowStep) => WorkflowStep;
    designer.dataBind();
    // The badge is compact, so connectors meet it when the node shrinks to fit. Positions, data and connections are untouched.
    const size: { width: number; height: number } = style === 'Badge' ? { width: 120, height: 104 } : { width: 200, height: 100 };
    designer.getWorkflow().workflowSteps.forEach((step: WorkflowStep) => designer.updateWorkflowItem(step.id as string, { size: size }, true));
    designer.refreshStepTemplate();
}

const TEMPLATE_STYLES: { text: string; value: TemplateStyle }[] = [
    { text: 'Detail Card', value: 'Card' },
    { text: 'Icon Badge', value: 'Badge' }
];

/**
 * Step Template workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'step-template.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule, DropDownListModule]
})
export class StepTemplateComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    public templateStyles: Object[] = TEMPLATE_STYLES;
    public fields: Object = { text: 'text', value: 'value' };
    private templateState: TemplateState = { style: 'Card', selectedId: '' };
    public stepTemplate: (args: WorkflowStepTemplateArgs) => HTMLElement = createStepTemplate(this.templateState);
    public getStepDefaults: ((step: WorkflowStep) => WorkflowStep) | undefined = stepTemplateDefaultsFor('Card');

    public onCreated(): void {
        this.workflow.loadWorkflow(stepTemplateWorkflow());
    }

    public onSelectionChanged(args: WorkflowSelectionChangedEventArgs): void {
        refreshSelection(this.workflow, this.templateState, args);
    }

    public styleChanged(changeArgs: { value: TemplateStyle | null }): void {
        if (changeArgs.value) {
            applyTemplateStyle(this.workflow, this.templateState, changeArgs.value);
        }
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
