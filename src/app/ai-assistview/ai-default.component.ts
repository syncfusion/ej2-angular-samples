import { Component, ViewChild, ViewEncapsulation, Inject, AfterViewChecked } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { defaultPromptResponseData, defaultSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-default.html',
    styleUrls: ['ai-default.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class AIAssistDefaultComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-default.component.css',
            'ai-default.html',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('defaultAIAssistView')
    public defaultAIAssistView: AIAssistViewComponent;

    public prompts: { [key: string]: string | string[] } [] = defaultPromptResponseData;

    public suggestions: string[] = defaultSuggestions;

    private abortController?: AbortController;

    public promptRequest = async (args: PromptRequestEventArgs) => {
        this.abortController = new AbortController();
        var foundPrompt = this.prompts.find((promptObj) => promptObj.prompt === args.prompt);
        const result: any = foundPrompt ? null : await getOpenAIModelAssistview(args as any, this.abortController);
        if (!foundPrompt && !result) {
            return;
        }
        const response = foundPrompt ? foundPrompt.response : result.response;
        this.defaultAIAssistView.addPromptResponse(response);
        this.defaultAIAssistView.promptSuggestions = foundPrompt?.suggestions as string[] || this.suggestions;
    };
}