/**
 * Workflow Designer Control
 */
import { ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FormInputTriggerComponent } from './form-input-trigger.component';
import { ScheduledTriggerComponent } from './scheduled-trigger.component';
import { WebhookTriggerComponent } from './webhook-trigger.component';
import { ManualTriggerComponent } from './manual-trigger.component';
import { StepTypesComponent } from './step-types.component';
import { ToolbarAndPanelsComponent } from './toolbar-and-panels.component';
import { WorkflowValidationComponent } from './workflow-validation.component';
import { ReadOnlyModeComponent } from './read-only-mode.component';
import { DataMappingWithExpressionsComponent } from './data-mapping-with-expressions.component';
import { ApiRequestAndBranchingComponent } from './api-request-and-branching.component';
import { StepTemplateComponent } from './step-template.component';
import { StepAndConnectionDefaultsComponent } from './step-and-connection-defaults.component';
import { ApiAndAiRequestHandlingComponent } from './api-and-ai-request-handling.component';
import { ExecutionEventsComponent } from './execution-events.component';
import { CustomEventHandlingComponent } from './custom-event-handling.component';
import { SaveAndLoadComponent } from './save-and-load.component';
import { KeyboardAccessibilityComponent } from './keyboard-accessibility.component';
import { LocalizationComponent } from './localization.component';

export const workflowDesignerAppRoutes: Object[] = [
    {
        path: ':theme/workflow-designer/form-input-trigger', component: FormInputTriggerComponent,
        name: 'Form Input Trigger', order: '01', category: 'Triggers',
        description: 'Collect structured input with a Form Input trigger. Nine field types capture the data and route each registration to the right confirmation.'
    },
    {
        path: ':theme/workflow-designer/scheduled-trigger', component: ScheduledTriggerComponent,
        name: 'Scheduled Trigger', order: '01', category: 'Triggers',
        description: 'Automate recurring work with a Scheduled trigger. A reminder repeats every minute, pauses on a Delay step and then posts a follow-up.'
    },
    {
        path: ':theme/workflow-designer/webhook-trigger', component: WebhookTriggerComponent,
        name: 'Webhook Trigger', order: '01', category: 'Triggers',
        description: 'Start a workflow from an incoming webhook. Send an order payload and a Switch step routes it to the Europe, Americas or operations team.'
    },
    {
        path: ':theme/workflow-designer/manual-trigger', component: ManualTriggerComponent,
        name: 'Manual Trigger', order: '01', category: 'Triggers',
        description: 'Run a workflow on demand with a Manual trigger. One click fetches a random quote, formats it as a table and composes the final message.'
    },
    {
        path: ':theme/workflow-designer/step-types', component: StepTypesComponent,
        name: 'Step Types', order: '02', category: 'Default Functionalities',
        description: 'Explore all 18 step types in one realistic restock review that combines triggers, requests, data shaping, approvals, AI and notifications.'
    },
    {
        path: ':theme/workflow-designer/toolbar-and-panels', component: ToolbarAndPanelsComponent,
        name: 'Toolbar and Panels', order: '02', category: 'Default Functionalities',
        description: 'Tailor the designer to your audience. Show or hide toolbar commands and panels, and drive the canvas from your own action buttons.'
    },
    {
        path: ':theme/workflow-designer/workflow-validation', component: WorkflowValidationComponent,
        name: 'Workflow Validation', order: '02', category: 'Default Functionalities',
        description: 'Catch problems before a workflow runs. Validation lists every error with the step it belongs to and refreshes as you correct them.'
    },
    {
        path: ':theme/workflow-designer/read-only-mode', component: ReadOnlyModeComponent,
        name: 'Read-only Mode', order: '02', category: 'Default Functionalities',
        description: 'Share workflows safely in a locked, read-only view. People can inspect and run a workflow without being able to change it.'
    },
    {
        path: ':theme/workflow-designer/data-mapping-with-expressions', component: DataMappingWithExpressionsComponent,
        name: 'Data Mapping with Expressions', order: '03', category: 'Actions and Flow Steps',
        description: 'Pass data between steps with expressions. Filter, sort and loop over an API response, then price an order with calculated variables.'
    },
    {
        path: ':theme/workflow-designer/api-request-and-branching', component: ApiRequestAndBranchingComponent,
        name: 'API Request and Branching', order: '03', category: 'Actions and Flow Steps',
        description: 'Combine an API Request with Condition and Switch steps. Customer feedback is stored, checked for dissatisfaction and routed to the right team.'
    },
    {
        path: ':theme/workflow-designer/step-template', component: StepTemplateComponent,
        name: 'Step Template', order: '04', category: 'Appearance',
        description: 'Replace the built-in step cards with your own design. Switch between two template styles at run time without reloading the workflow.'
    },
    {
        path: ':theme/workflow-designer/step-and-connection-defaults', component: StepAndConnectionDefaultsComponent,
        name: 'Step and Connection Defaults', order: '04', category: 'Appearance',
        description: 'Apply a consistent look to every step and connection from one place. Change the connection type or colour coding and the canvas follows.'
    },
    {
        path: ':theme/workflow-designer/api-and-ai-request-handling', component: ApiAndAiRequestHandlingComponent,
        name: 'API and AI Request Handling', order: '05', category: 'Events',
        description: 'Control every outgoing request. Add headers, block untrusted hosts, update a request body and route AI calls through your own service.'
    },
    {
        path: ':theme/workflow-designer/execution-events', component: ExecutionEventsComponent,
        name: 'Execution Events', order: '05', category: 'Events',
        description: 'Follow a run as it happens. Every event the designer raises is listed under the step that raised it, with the newest highlighted.'
    },
    {
        path: ':theme/workflow-designer/custom-event-handling', component: CustomEventHandlingComponent,
        name: 'Custom Event Handling', order: '05', category: 'Events',
        description: 'Connect workflows to your own services. Custom steps hand work to the application, which returns results that later steps can use.'
    },
    {
        path: ':theme/workflow-designer/save-and-load', component: SaveAndLoadComponent,
        name: 'Save and Load', order: '06', category: 'Serialization',
        description: 'Persist workflows as JSON. Save a snapshot, revert changes, download the file, or load a workflow from pasted JSON or a file.'
    },
    {
        path: ':theme/workflow-designer/keyboard-accessibility', component: KeyboardAccessibilityComponent,
        name: 'Keyboard Accessibility', order: '07', category: 'Accessibility and Localization',
        description: 'Build and run workflows entirely from the keyboard. A live reference lists every shortcut and highlights the one you press.'
    },
    {
        path: ':theme/workflow-designer/localization', component: LocalizationComponent,
        name: 'Localization', order: '07', category: 'Accessibility and Localization',
        description: 'Customize the designer’s interface text in a single default language (French). Every caption, tooltip and message is read from the locale strings.'
    }
];
export const WorkflowDesignerSampleModule: ModuleWithProviders<RouterModule> = RouterModule.forChild(workflowDesignerAppRoutes);
