import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewAllModule, AIAssistViewComponent, PromptRequestEventArgs, AttachmentSettingsModel, SpeechToTextSettingsModel } from '@syncfusion/ej2-angular-interactive-chat';
import { defaultPromptResponseData, overviewSuggestions, overviewWeatherSources, overviewWeatherUsage } from './promptResponseData';
import { Browser } from '@syncfusion/ej2-base';
import { ChartAllModule } from '@syncfusion/ej2-angular-charts';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
  selector: 'control-content',
  imports: [AIAssistViewAllModule, ChartAllModule],
  standalone: true,
  templateUrl: 'ai-overview.html',
  styleUrls: ['ai-overview.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AIAssistOverviewComponent {
  constructor(@Inject('sourceFiles') private sourceFiles: any) {
      sourceFiles.files = [
        'ai-overview.component.css',
        'ai-overview.html',
        'promptResponseData.ts'
      ];
  }

  @ViewChild('overviewAIAssistView')
  public overviewAIAssistView: AIAssistViewComponent;

  @ViewChild('responseChartTemplate')
  public responseChartTemplate: any;

  public width: string = Browser.isDevice ? '100%' : '75%';
  public title: string = 'Weather Data';
  public tooltip: Object = { enable: true, enableHighlight: true };
  public legend: Object = { visible: false };
  public marker1: Object = { visible: true, width: 7, height: 7 };
  public marker2: Object = { visible: true, width: 7, height: 7, isFilled: true };
  public chartArea: Object = { border: { width: 0 } };
  public primaryXAxis: Object = {
      valueType: 'Category',
      majorGridLines: { width: 0 },
      minorGridLines: { width: 0 },
      majorTickLines: { width: 0 }
  };
  public primaryYAxis: Object = {
      minimum: 0, maximum: 100, interval: 20,
      lineStyle: { width: 0 },
      majorTickLines: { width: 0 },
      labelFormat: '{value}°F'
  };
  public axis: Object = [{
    majorGridLines: { width: 0 },
    majorTickLines: { width: 0 },
    rowIndex: 0, opposedPosition: true,
    lineStyle: { width: 0 },
    minimum: 24, maximum: 36, interval: 2,
    name: 'yAxis',
    labelFormat: '{value}°C'
  }];
  public layout: string = 'Full';
  public showHeader: boolean = true;
  public showCitations: boolean = true;
  public showPlanProgress: boolean = true;
  public showCheckpoints: boolean = true;
  public allowCustomConnectors: boolean = true;
  public activeConversationId: string = 'weather';
  public selectedModel: string = 'gpt-4o-mini';
  public suggestions: string[] = overviewSuggestions;
  public promptsData: any[] = defaultPromptResponseData;
  public agentModeSettings: any = { enable: true };
  public contextWindowSettings: any = { enable: true };
  public voiceSettings: any = { enable: true };
  public models: any[] = [
    { id: 'gpt-4o-mini', name: 'gpt-4o-mini' },
    { id: 'gpt-5-mini', name: 'gpt-5-mini' },
    { id: 'gpt-5', name: 'gpt-5' }
  ];
  public conversationHistory: any[] = [];
  public connectors: any[] = [
    {
      id: 'weather-mcp',
      name: 'Weather MCP',
      description: 'Remote MCP server for weekly forecasts.',
      status: 'connected',
      enabled: true,
      transport: 'mcp',
      serverUrl: 'https://example.com/mcp/weather',
      tools: [{ id: 'weekly-forecast', description: 'Reads the weekly forecast for a region.' }]
    },
    {
      id: 'deepwiki',
      name: 'DeepWiki',
      description: 'Documentation of public GitHub repositories.',
      status: 'connected',
      enabled: true,
      transport: 'mcp',
      serverUrl: 'https://mcp.deepwiki.com/mcp',
      tools: [{ id: 'read-wiki', description: 'Reads documentation for a public repository.' }]
    },
    {
      id: 'clock',
      name: 'World clock',
      description: 'Local time anywhere.',
      status: 'connected',
      enabled: true,
      tools: [{ id: 'get-local-time', description: 'Current date and time in a time zone.' }]
    }
  ];
  public skills: any[] = [
    {
      id: 'summarize',
      name: 'Summarize',
      description: 'Summarizes the selected weather comparison.',
      sample: 'Summarize the weekly weather comparison.',
      instructions: 'Summarize the comparison in a short paragraph and keep the cited sources.'
    },
    {
      id: 'rewrite',
      name: 'Rewrite',
      description: 'Rewrite content for clarity and professionalism.',
      sample: 'Improve clarity and professional tone',
      instructions: 'Rewrite the content for clarity and a professional tone.'
    }
  ];
  public defaultPrompts: any[] = [
    {
      prompt: 'How does the weather vary throughout the week in Germany and Japan?',
      response: '**Weekly Weather Overview**<p>The chart below shows temperature variations across the week. The column series represents daily temperature highs, while the spline series reflects a smoother trend of average temperatures.</p>',
      sources: overviewWeatherSources,
      usage: overviewWeatherUsage,
      suggestions: overviewSuggestions,
      blocks: [
        {
          blockType: 'thinking',
          title: 'Thinking',
          collapsible: true,
          collapsed: true,
          isActive: false,
          stages: [
            { iconCss: 'e-icons e-search', status: 'completed', content: 'Searching for weather data from external sources and retrieving weekly forecasts for both Germany and Japan.', editableContext: [{ name: 'Query Type', value: 'Weather Analysis', type: 'Variable' }] },
            { iconCss: 'e-icons e-bullet-2', status: 'completed', content: 'Processing retrieved datasets and normalizing temperature values for accurate comparison.', editableContext: [{ name: 'Complexity Level', value: 'Moderate', badge: 'Success', type: 'Context' }] },
            { iconCss: 'e-icons e-bullet-2', status: 'completed', content: 'Analyzing weekly temperature trends to identify variations and patterns across both regions.', editableContext: [{ name: 'Complexity Level', value: 'Multi-faceted', badge: 'Success', type: 'Context' }] },
            { iconCss: 'e-icons e-check', status: 'completed', content: 'Summarizing key observations from the weekly data to provide a clear overview of temperature changes and generating insights.', editableContext: [{ name: 'Complexity Level', value: 'Moderate', badge: 'Success', type: 'Context' }] }
          ]
        },
        {
          blockType: 'tool',
          toolName: 'weather-chart',
          props: {
            columnData: [
              { x: 'Sun', y: 35 }, { x: 'Mon', y: 40 }, { x: 'Tue', y: 80 }, { x: 'Wed', y: 70 },
              { x: 'Thu', y: 65 }, { x: 'Fri', y: 55 }, { x: 'Sat', y: 50 }
            ],
            splineData: [
              { x: 'Sun', y: 30 }, { x: 'Mon', y: 28 }, { x: 'Tue', y: 29 }, { x: 'Wed', y: 30 },
              { x: 'Thu', y: 33 }, { x: 'Fri', y: 32 }, { x: 'Sat', y: 34 }
            ]
          }
        },
        { blockType: 'text', content: '**Key Insights:** The bar values indicate a sharp temperature spike on Tuesday and Wednesday, suggesting very hot conditions mid-week. Meanwhile, the spline line shows a relatively stable average temperature trend throughout the week. This difference highlights short-term heat surges compared to overall steady climatic conditions.' }
      ]
    }
  ];

  public uiTemplates: { [key: string]: any } = { 'weather-chart': null };

  public responseToolbarSettings: any = {
    items: [
      { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
      { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
      { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
      { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
      { iconCss: 'e-icons e-assist-regenerate', tooltip: 'Regenerate' }
    ]
  };

  public enableAttachments: boolean = true;
  public attachmentSettings: AttachmentSettingsModel = {
    saveUrl: 'https://services.syncfusion.com/angular/production/api/FileUploader/Save',
    removeUrl: 'https://services.syncfusion.com/angular/production/api/FileUploader/Remove'
  };
  public speechToTextSettings: SpeechToTextSettingsModel = { enable: true };
  private abortController?: AbortController;

  public ngOnInit(): void {
    this.conversationHistory = [
      { id: 'weather', title: 'Weekly weather', prompts: this.defaultPrompts },
      {
        id: 'notes',
        title: 'Meeting notes',
        isPinned: true,
        prompts: [{
          prompt: 'Summarize the planning meeting.',
          response: 'The team agreed to compare weekly forecasts and publish the chart [1].',
          sources: overviewWeatherSources,
          usage: overviewWeatherUsage
        }]
      }
    ];
  }

  public ngAfterViewInit(): void {
    this.uiTemplates = { 'weather-chart': this.responseChartTemplate };
    this.overviewAIAssistView.prompts = this.defaultPrompts;
    this.showChart();
  }

  private showChart(): void {
    const view: any = this.overviewAIAssistView;
    const prompt: any = this.defaultPrompts[0];
    const tool: any = ((prompt && prompt.blocks) || []).filter((block: any) => block && block.blockType === 'tool' && block.toolName === 'weather-chart')[0];
    const state: any = view && view.runtime && view.runtime.getState && view.runtime.getState();
    const thread: any = state && state.threads && state.threads.weather;
    if (!tool || !thread) {
      return;
    }
    Object.keys(thread.messages || {}).forEach((id: string) => {
      const node: any = thread.messages[id];
      if (!node || node.role !== 'assistant') {
        return;
      }
      node.parts = node.parts || [];
      if (node.parts.some((part: any) => part.type === 'ui')) {
        return;
      }
      const textIndex: number = node.parts.findIndex((part: any) => part.type === 'text');
      node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
        type: 'ui',
        uiId: 'weather-chart-' + id,
        status: 'submitted',
        spec: { type: 'weather-chart', title: 'Weather Data', data: tool.props || {} }
      });
    });
    if (view.threadView && view.threadView.refresh) {
      view.threadView.refresh();
    }
  }

  public promptRequest = async (args: PromptRequestEventArgs) => {
    this.abortController = new AbortController();
    const foundPrompt = (this.promptsData || []).find((p: any) => p.prompt === args.prompt);
    const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
    if (!result || !this.overviewAIAssistView) {
      return;
    }
    const planId = (this.overviewAIAssistView as any).updatePlan({
      title: 'Response plan',
      items: [
        { id: 'gather', text: 'Gather the answer', status: 'complete' },
        { id: 'cite', text: 'Attach sources', status: 'complete' }
      ]
    });
    if (planId) {
      (this.overviewAIAssistView as any).updatePlanItem(planId, 'cite', 'complete', 'Sources ready');
    }
    (this.overviewAIAssistView as any).addCheckpoint('Response ready');
    this.overviewAIAssistView.addPromptResponse(result.response, true, {
      sources: overviewWeatherSources,
      usage: result.usage || overviewWeatherUsage,
      suggestions: foundPrompt && foundPrompt.suggestions ? foundPrompt.suggestions : overviewSuggestions
    });
    this.overviewAIAssistView.promptSuggestions = (foundPrompt && foundPrompt.suggestions) || overviewSuggestions || [];
  };

  public stopRespondingClick = (): void => {
    if (this.abortController) {
      this.abortController.abort();
    }
  };
}
