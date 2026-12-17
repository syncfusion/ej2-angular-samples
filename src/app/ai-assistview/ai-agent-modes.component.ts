import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { agentModeSuggestions, customAgents } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-agent-modes.html',
    styleUrls: ['ai-agent-modes.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistAgentModesComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-agent-modes.html',
            'ai-agent-modes.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('agentModesAIAssistView')
    public agentModesAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = agentModeSuggestions;
    public agentMode: any = {
        enable: true
    };
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.agentModesAIAssistView && result) {
            this.agentModesAIAssistView.addPromptResponse(result.response, true);
            this.agentModesAIAssistView.promptSuggestions = agentModeSuggestions;
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
