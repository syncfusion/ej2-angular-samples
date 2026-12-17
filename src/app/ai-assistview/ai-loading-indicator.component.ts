import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { DropDownListModule, ChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';

import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

import { defaultPromptResponseData, defaultSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

type LoadingType = 'dot' | 'spinner' | 'text' | 'textIndicator';
@Component({
    selector: 'control-content',
    templateUrl: 'ai-loading-indicator.html',
    styleUrls: ['ai-loading-indicator.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule, SBActionDescriptionComponent, SBDescriptionComponent, DropDownListModule]
})
export class AIAssistLoadingIndicatorComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-loading-indicator.html',
            'ai-loading-indicator.component.css',
            'promptResponseData.ts'
        ];
    }
    @ViewChild('loadingAIAssistView')
    public loadingAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = defaultSuggestions;
    public prompts: { [key: string]: string | string[] }[] = defaultPromptResponseData;
    public selectedLoadingType: LoadingType = 'dot';
    public loadingTypeOptions: { text: string; value: string }[] = [
    { text: 'Dot', value: 'dot' },
    { text: 'Spinner', value: 'spinner' },
    { text: 'Text', value: 'text' },
    { text: 'Text with indicator', value: 'textIndicator' }
    ];

    public loadingTypeFields = {
    text: 'text',
    value: 'value'
    };
    public currentAnimationTemplate: string =
        '<div class="assistview-dot-loading"><span></span><span></span><span></span></div>';
    public loadingTypeTemplates: Record<LoadingType, string> = {
        dot: '<div class="assistview-dot-loading"><span></span><span></span><span></span></div>',
        spinner: '<div class="assistview-spinner-loading"><div class="spinner"></div></div>',
        text: '<div class="assistview-status-loading">' +
                '<span class="status-1">🧠 Understanding request...</span>' +
                '<span class="status-2">✍️ Drafting response...</span>' +
                '<span class="status-3">🚀 Almost ready...</span>' +
              '</div>',
        textIndicator: '<div class="assistview-text-indicator">' +
                            '<span>Generating</span>' +
                            '<div class="assistview-dots"><span></span><span></span><span></span></div>' +
                       '</div>'
    };
    public onLoadingTypeChange = (args: ChangeEventArgs): void => {
        this.selectedLoadingType = args.value as LoadingType;
        this.currentAnimationTemplate = this.loadingTypeTemplates[this.selectedLoadingType] || this.loadingTypeTemplates.dot;
        this.loadingAIAssistView.responseAnimationTemplate = this.currentAnimationTemplate;
        this.loadingAIAssistView.dataBind();
    };
    private abortController?: AbortController;
    public promptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const foundPrompt = this.prompts.find((promptObj) => promptObj.prompt === args.prompt);
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result) {
            return;
        }
        this.loadingAIAssistView.addPromptResponse(result.response);
        this.loadingAIAssistView.promptSuggestions = (foundPrompt?.suggestions as string[]) || this.promptSuggestions;
    };
    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
