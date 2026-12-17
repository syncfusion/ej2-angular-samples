import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { conversationHistorySuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-conversation-history.html',
    styleUrls: ['ai-conversation-history.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistConversationHistoryComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-conversation-history.html',
            'ai-conversation-history.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('conversationHistoryAIAssistView')
    public conversationHistoryAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = conversationHistorySuggestions;
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.conversationHistoryAIAssistView && result) {
            this.conversationHistoryAIAssistView.addPromptResponse(result.response, true);
            this.conversationHistoryAIAssistView.promptSuggestions = conversationHistorySuggestions;
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
