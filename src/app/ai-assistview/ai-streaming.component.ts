import { Component, ViewChild, ViewEncapsulation, Inject, AfterViewChecked } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { streamingData, streamingSuggestions } from './promptResponseData';
import { MarkdownConverter } from '@syncfusion/ej2-markdown-converter';
import { getOpenAIModelAssistview } from '../common/ai-service';
@Component({
    selector: 'control-content',
    templateUrl: 'ai-streaming.html',
    styleUrls: ['ai-streaming.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class AIAssistStreamComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-streaming.component.css',
            'ai-streaming.html', 
            'promptResponseData.ts'
        ];
    }

    @ViewChild('streamAIAssistView')
    public streamAIAssistView: AIAssistViewComponent | undefined;
    public prompts: { [key: string]: string | string[] } [] = streamingData;
    public suggestions: string[] = streamingSuggestions;
    private abortController?: AbortController;

    public promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        let streamingResponse: any = this.prompts.find(data => data['prompt'] === args.prompt);
        const result: any = streamingResponse ? null : await getOpenAIModelAssistview(args as any, this.abortController);
        if (!streamingResponse && !result) {
            return;
        }
        const response = streamingResponse ? streamingResponse.response : result.response;
        this.streamAIAssistView?.addPromptResponse(response);
        this.streamAIAssistView!.promptSuggestions = streamingResponse ? streamingResponse.suggestions : this.suggestions;
    };
}