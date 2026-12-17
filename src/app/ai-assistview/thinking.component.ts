import { Component, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewAllModule } from '@syncfusion/ej2-angular-interactive-chat';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
  selector: 'control-content',
  imports: [AIAssistViewAllModule],
  standalone: true,
  templateUrl: 'thinking.html',
  styleUrls: ['thinking.component.css'],
  encapsulation: ViewEncapsulation.None
})

export class AIAssistThinkingComponent {
  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = [
      'thinking.component.css',
      'thinking.html'
    ];
  }

  public promptSuggestions: string[] = [
    'Suggest ways to improve decision making',
    'Explain how climate change affects everyday life'
  ];

  public showToolCalls: boolean = true;

  // Constructor typing mismatched in the TypeScript sample, so the provider is cast.
  public provider: any = new (OpenAIProvider as any)({
    url: '/ai/openai/responses',
    modelsUrl: '/ai/openai/models',
    modelIds: ['gpt-5-mini', 'gpt-5', 'gpt-4.1'],
    defaultModel: 'gpt-5-mini'
  });
}
