import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowApiRequest, WorkflowBeforeRequestSendEventArgs, WorkflowExecutionStepStartedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { requestShapingWorkflow } from './data-source';

/** Parses the AI result for the Formatter. The AI step's output arrives as the string '{"response":"<JSON text>"}', so it is parsed twice (the wrapper, then the JSON text inside) to give the Formatter an object instead of a string with escaped line breaks. */
function parseAiResponse(args: WorkflowExecutionStepStartedEventArgs): void {
    const previous = args.previousStepResult;
    if (!args.step || args.step.stepType !== 'Formatter' || !previous || previous.stepType !== 'AI') {
        return;
    }
    try {
        previous.response = JSON.parse(JSON.parse(previous.response as unknown as string).response);
    } catch (e) {
        // The AI did not return JSON; the Formatter shows the original text.
    }
}

/** Adds the Wikipedia query parameters to the request just before it is sent (beforeRequestSend). */
function addWikipediaQuery(args: WorkflowBeforeRequestSendEventArgs): void {
    if (args.requestType !== 'ApiRequest' || !args.step || args.step.id !== 'ApiRequest') {
        return;
    }
    // Inside a Loop, the previous step's response is the current topic.
    const topic: string = String(args.previousStepResult && args.previousStepResult.response !== undefined ? args.previousStepResult.response : '');
    const request = args.request as WorkflowApiRequest;
    request.queryParams = [
        { key: 'action', value: 'query' },
        { key: 'list', value: 'search' },
        { key: 'srsearch', value: topic },
        { key: 'srlimit', value: '1' },
        { key: 'format', value: 'json' },
        { key: 'origin', value: '*' }
    ];
}

/**
 * API and AI Request Handling workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'api-and-ai-request-handling.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule]
})
export class ApiAndAiRequestHandlingComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;

    public addWikipediaQuery(args: WorkflowBeforeRequestSendEventArgs): void {
        addWikipediaQuery(args);
    }

    public parseAiResponse(args: WorkflowExecutionStepStartedEventArgs): void {
        parseAiResponse(args);
    }

    public onCreated(): void {
        this.workflow.loadWorkflow(requestShapingWorkflow());
    }

}
