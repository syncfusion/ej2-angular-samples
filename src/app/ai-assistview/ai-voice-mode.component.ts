import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { voiceModeSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-voice-mode.html',
    styleUrls: ['ai-voice-mode.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistVoiceModeComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-voice-mode.html',
            'ai-voice-mode.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('voiceModeAIAssistView')
    public voiceModeAIAssistView: AIAssistViewComponent;
    public promptSuggestions: string[] = voiceModeSuggestions;
    public voiceSettings: any = { enable: true };
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.voiceModeAIAssistView && result) {
            this.voiceModeAIAssistView.addPromptResponse(result.response, true);
            this.voiceModeAIAssistView.promptSuggestions = voiceModeSuggestions;
        }
    };

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
