import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import {
  AIAssistViewModule,
  AIAssistViewComponent,
  PromptRequestEventArgs
} from '@syncfusion/ej2-angular-interactive-chat';
import { CommonModule } from '@angular/common';
import { getAIResponse } from '../common/ai-service';
import { commandPrompts, agentPrompts, mentionSuggestions } from './mentionData';

export const agents: any[] = [
    { id: 'TechSupport', name: 'TechSupport', description: 'Help troubleshoot VPN connectivity issues.', placeholder: 'Ask about VPN, network, or device issues', iconCss: 'e-icons e-comment-status' },
    { id: 'HRAssistant', name: 'HRAssistant', description: 'What is the parental leave policy?', placeholder: 'Ask about leave, benefits, and HR policies', iconCss: 'e-icons e-people' },
    { id: 'KnowledgeBase', name: 'KnowledgeBase', description: 'Find details about the employee onboarding process.', iconCss: 'e-icons e-objects' }
];
export const commands: any[] = [
    { id: 'table', name: '/table', description: 'Answer as a markdown table', placeholder: 'Format the response as a table', iconCss: 'e-icons e-table' },
    { id: 'rewrite', name: '/rewrite', description: 'Rewrite content for clarity and professionalism.', placeholder: 'Improve clarity and professional tone', iconCss: 'e-icons e-rename' },
    { id: 'checklist', name: '/checklist', description: 'Convert a process into a step-by-step checklist.', iconCss: 'e-icons e-list-unordered' }        
];
export const mentionSources: any[] = [
    {
        mentionChar: '@',
        dataSource: agents,
        fields: { text: 'name', value: 'id', iconCss: 'iconCss' },
        filterType: 'StartsWith',
        highlight: true
    },
    {
        mentionChar: '/',
        dataSource: commands,
        showMentionChar: false,
        fields: { text: 'name', value: 'id' },
        itemTemplate: '<div class="listItems"><span class="commandIcon ${iconCss}"></span><span class="commandName">${name}</span><span class="commandDesc">${description}</span></div>',
        displayTemplate: '<span class="e-aiassist-mention-item-chip">${name}</span>'
    }
];
export function buildSystemPrompt(mentions: any[]): string {
    const prompts: string[] = [];
    (mentions || []).forEach((mention: any) => {
        const id = mention && mention.itemData ? mention.itemData.id : undefined;
        if (id && commandPrompts[id]) {
            prompts.push(commandPrompts[id]);
        }
        if (id && agentPrompts[id]) {
            prompts.push(agentPrompts[id]);
        }
    });
    const selectedCount = (args_mentions_count => args_mentions_count || 0)(mentions && mentions.length);
    if (selectedCount > 1) {
        prompts.unshift(
            'Composition: ' + selectedCount + ' mentions are active. ' +
            'Produce a single response that respects every selected agent scope and applies every selected command in order. ' +
            'Commands format the agents\' content; never let one agent override another. '
        );
    }
    return prompts.join('\n\n');
}
@Component({
  selector: 'control-content',
  templateUrl: 'ai-mention.html',
  styleUrls: ['ai-mention.component.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [AIAssistViewModule, CommonModule]
})
export class AIAssistMentionComponent {
  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = [
      'ai-mention.html',
      'ai-mention.component.css',
      'mentionData.ts'
    ];
  }
  @ViewChild('mentionAIAssistView')
  public mentionAIAssistView: AIAssistViewComponent;
  public promptPlaceholder: string = "Type a prompt and use '/' for commands or '@' for agents...";
  public promptSuggestions: string[] = [...mentionSuggestions];
  public mentions: any[] = mentionSources;
  private abortController?: AbortController;
  public stopRespondingClick = (): void => {
    if (this.abortController) {
      this.abortController.abort();
    }
  };
  public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
    this.abortController = new AbortController();
    try {
      const aiArgs: any = {
        prompt: args.prompt,
        systemPrompt: buildSystemPrompt((args as any).mentions || [])
      };
      const reply: any = await getAIResponse(aiArgs, this.abortController);
      const response: any = aiArgs.systemPrompt && reply?.response ? reply.response : reply;
      this.mentionAIAssistView.addPromptResponse(response);
    } catch {
      this.mentionAIAssistView.addPromptResponse(
        'We could not reach the AI service; please try again later.'
      );
    }
    this.mentionAIAssistView.promptSuggestions = [...mentionSuggestions];
  };
}
