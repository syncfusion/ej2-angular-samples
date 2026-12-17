import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { defaultSuggestions } from './promptResponseData';
import { getAIResponse } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-quote.html',
    styleUrls: ['ai-quote.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistQuoteComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-quote.html',
            'ai-quote.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('quoteAIAssistView')
    public quoteAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = [
        'Summarize the key points of quote reply',
        'How do I quote part of an answer?'
    ];
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const response: any = await getAIResponse(args as any, this.abortController);
        if (this.quoteAIAssistView && response) {
            this.quoteAIAssistView.addPromptResponse(response);
            this.quoteAIAssistView.promptSuggestions = defaultSuggestions;
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
