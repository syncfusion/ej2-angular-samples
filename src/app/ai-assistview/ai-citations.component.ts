import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { citationSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-citations.html',
    styleUrls: ['ai-citations.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistCitationsComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-citations.html',
            'ai-citations.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('citationsAIAssistView')
    public citationsAIAssistView: AIAssistViewComponent;
    public showCitations: boolean = true;
    public prompts: any[] = [citationSuggestions[0]];
    public promptSuggestions: string[] = citationSuggestions.map((item) => item.prompt);
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const cited = citationSuggestions.find((item) => item.prompt === args.prompt);
        const result: any = await getOpenAIModelAssistview(Object.assign({}, args, {
            systemPrompt: 'Answer the question and cite sources with bracketed numbers such as [1] and [2]. Keep the answer short and specific.'
        }), this.abortController);
        const response = result && result.response && result.response.indexOf('We could not reach the AI service') === -1
            ? result.response
            : (cited && cited.response);
        if (!this.citationsAIAssistView || !response) {
            return;
        }
        this.citationsAIAssistView.addPromptResponse(response, true, cited ? { sources: cited.sources } : null);
        this.citationsAIAssistView.promptSuggestions = citationSuggestions.map((item) => item.prompt);
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
