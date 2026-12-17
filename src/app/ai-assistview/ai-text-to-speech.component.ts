import { Component, ViewChild, Inject} from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, ToolbarSettingsModel, ToolbarItemClickedEventArgs, PromptRequestEventArgs, PromptModel } from '@syncfusion/ej2-angular-interactive-chat';
import * as Marked from 'marked';
import { getOpenAIModelAssistview } from '../common/ai-service';
import {AIToastComponent} from '../common/ai-toast.component';

@Component({
  standalone: true,
  imports: [AIAssistViewModule, AIToastComponent],
  selector: 'app-root',
  templateUrl: './ai-text-to-speech.html',
  styleUrl: './ai-text-to-speech.component.css'
  })

  export class TextToSpeechAssistComponent {
  @ViewChild('assistView') assistViewInstance!: AIAssistViewComponent;

  public toolbarSettings: ToolbarSettingsModel = {
    items: [{ iconCss: 'e-icons e-refresh', align: 'Right' }],
    itemClicked: this.onToolbarItemClicked.bind(this),
  };

  constructor(@Inject('sourceFiles') private sourceFiles: any) {
          sourceFiles.files = [
              'ai-text-to-speech.html', 
              'ai-text-to-speech.component.css'
          ];
  }
  private abortController?: AbortController;
  private stopStreaming: boolean = false;

   public promptsData = [
        {
            prompt: "What is AI?",
            response: "<div>AI stands for Artificial Intelligence, enabling machines to mimic human intelligence for tasks such as learning, problem-solving, and decision-making.</div>"
        }
    ];
  public responseToolbarSettings: any = {
    items: [
      { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
      { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
      { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
      { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
    ],
  };

  public streamResponse = async (response: string) => {
    let lastResponse = "";
    const responseUpdateRate = 10;
    let i = 0;
    const responseLength = response.length;
    while (i < responseLength && !this.stopStreaming) {
      lastResponse += response[i];
      i++;
      if (i % responseUpdateRate === 0 || i === responseLength) {
        const htmlResponse = Marked.parse(lastResponse);
        this.assistViewInstance.addPromptResponse(htmlResponse, i === responseLength);
        this.assistViewInstance.scrollToBottom();
      }
      await new Promise(resolve => setTimeout(resolve, 15)); // Delay for streaming effect
    }
  };

  public onToolbarItemClicked(args: ToolbarItemClickedEventArgs): void {
    if (args.item.iconCss === 'e-icons e-refresh') {
      this.assistViewInstance.prompts = [];
    }
  }

  public async onPromptRequest(args: PromptRequestEventArgs): Promise<void> {
    if (!args?.prompt?.trim() || !this.assistViewInstance) return;
    this.abortController = new AbortController();
    const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
    if (!result) {
        return;
    }
    this.assistViewInstance.addPromptResponse(result.response);
  }
}