import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-split-view.html',
    styleUrls: ['ai-split-view.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistSplitViewComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-split-view.html',
            'ai-split-view.component.css'
        ];
    }

    @ViewChild('splitViewAIAssistView')
    public splitViewAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = [
        'Fix the month bug in utils.ts',
        'Add JSDoc comments to utils.ts'
    ];
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (!result || !this.splitViewAIAssistView) {
            return;
        }
        this.splitViewAIAssistView.addPromptResponse(result.response, true);
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
