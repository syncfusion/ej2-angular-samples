import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewAllModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
  selector: 'control-content',
  imports: [AIAssistViewAllModule],
  standalone: true,
  templateUrl: 'ai-thinking.html',
  styleUrls: ['ai-thinking.component.css'],
  encapsulation: ViewEncapsulation.None
})

export class AIAssistThinkingComponent {
  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = [
      'ai-thinking.component.css',
      'ai-thinking.html',
      'promptResponseData.ts'
    ];
  }

  @ViewChild('thinkingAIAssistView')
  public thinkingAIAssistView: AIAssistViewComponent;

  public conversationStorage: string = 'Memory';
  public prompts: any[] = [{
    prompt: 'Should I refactor this module now or ship the bug fix first?',
    response: 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.'
  }];

  public promptSuggestions: string[] = [
    'Should I refactor this module now or ship the bug fix first?',
    'Walk through how to choose between two implementation options'
  ];

  public showToolCalls: boolean = true;
  public showReasoning: boolean = true;
  private abortController?: AbortController;

  public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
    this.abortController = new AbortController();
    const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
    if (!result || !this.thinkingAIAssistView) {
      return;
    }
    this.thinkingAIAssistView.addPromptResponse(result.response, true);
  };

  public stopRespondingClick = (): void => {
    if (this.abortController) {
      this.abortController.abort();
    }
  };
}
