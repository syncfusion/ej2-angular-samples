import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-diagrams.html',
    styleUrls: ['ai-diagrams.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistDiagramsComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-diagrams.html',
            'ai-diagrams.component.css'
        ];
    }

    @ViewChild('diagramsAIAssistView')
    public diagramsAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = [
        'Draw the OAuth authorization code flow as a sequence diagram',
        'Draw a CI/CD pipeline as a flowchart',
        'Draw the states of an online order'
    ];
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.diagramsAIAssistView && result) {
            this.diagramsAIAssistView.addPromptResponse(result.response, true);
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
