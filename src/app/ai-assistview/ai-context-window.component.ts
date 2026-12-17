import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { contextWindowSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-context-window.html',
    styleUrls: ['ai-context-window.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistContextWindowComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-context-window.html',
            'ai-context-window.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('contextWindowAIAssistView')
    public contextWindowAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = contextWindowSuggestions;
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.contextWindowAIAssistView && result) {
            this.contextWindowAIAssistView.addPromptResponse(result.response, true);
            this.contextWindowAIAssistView.promptSuggestions = contextWindowSuggestions;
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
