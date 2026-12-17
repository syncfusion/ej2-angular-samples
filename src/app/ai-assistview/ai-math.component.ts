import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-math.html',
    styleUrls: ['ai-math.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistMathComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-math.html',
            'ai-math.component.css'
        ];
    }

    @ViewChild('mathAIAssistView')
    public mathAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = [
        'Derive the quadratic formula',
        'Compound interest: 10,000 at 7% a year plus 500 a month for 10 years',
        'Explain the Fourier transform with its formula'
    ];
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.mathAIAssistView && result) {
            this.mathAIAssistView.addPromptResponse(result.response, true);
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
