import { Component, ViewChild, ViewEncapsulation, Inject, AfterViewInit } from '@angular/core';
import {
  AIAssistViewModule,
  AIAssistViewComponent,
  PromptRequestEventArgs,
  ToolbarItemClickedEventArgs,
  ToolbarSettingsModel
} from '@syncfusion/ej2-angular-interactive-chat';
import { CommonModule } from '@angular/common';
import { ChartAllModule } from '@syncfusion/ej2-angular-charts';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { Browser } from '@syncfusion/ej2-base';
import { generativeSuggestions, promptsData, toolSystemPrompt } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

/**
 * Generative UI Component
 */
@Component({
  selector: 'control-content',
  templateUrl: 'ai-generative-ui.html',
  styleUrls: ['ai-generative-ui.component.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [AIAssistViewModule, GridModule, ChartAllModule, CommonModule]
})
export class AIAssistGenerativeUIComponent implements AfterViewInit {
  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = [
      'ai-generative-ui.component.css',
      'ai-generative-ui.html', 
      'promptResponseData.ts'
    ];
  }

  @ViewChild('generativeAIAssistView')
  public generativeAIAssistView: AIAssistViewComponent;

  @ViewChild('responseChartTemplate')
  public responseChartTemplate: any;

  @ViewChild('responseGridTemplate')
  public responseGridTemplate: any;

  @ViewChild('responseCardTemplate')
  public responseCardTemplate: any;

  // Configuration Properties
  public currentChartConfig: any = {};
  public currentGridConfig: any = {};
  // public promptSuggestionsHeader: string = 'Suggested Prompts';
  public showClearButton: boolean = true;
  public uiTemplates: { [key: string]: any } = {};
  public promptSuggestions: string[] = generativeSuggestions;
  public prompts: any = [];

  // Chart Props

  public primaryXAxis: Object = {
      valueType: 'Category',
      title: this.currentChartConfig.xAxisTitle || this.currentChartConfig.xField,
      labelIntersectAction: 'Rotate45',
  };

  public primaryYAxis: Object = {
      title: this.currentChartConfig.yAxisTitle || this.currentChartConfig.yField,
  };

  public legend: Object = {
      visible: this.currentChartConfig.enableLegend !== false
  };

  public tooltip: Object = {
    enable: this.currentChartConfig.enableTooltip !== false,
  };
  public marker1: Object = {
    visible: true,
  };

  // Grid props

  public pageOptions: Object = {
    pageSize: 8,
  };

  public assistViewToolbarSettings: ToolbarSettingsModel = {
    items: [{ iconCss: 'e-icons e-refresh', align: 'Right' }],
    itemClicked: (args: ToolbarItemClickedEventArgs) => {
      if (args.item.iconCss === 'e-icons e-refresh') {
        this.generativeAIAssistView.prompts = [];
        this.generativeAIAssistView.promptSuggestions = this.promptSuggestions;
      }
    }
  };

  /**
   * Angular lifecycle hook - Register tools after view initialization
   */
  ngAfterViewInit(): void {
      this.uiTemplates = {
        'weather-card': this.responseCardTemplate,
        'chart-tool': this.responseChartTemplate,
        'grid-tool': this.responseGridTemplate
      };
      this.generativeAIAssistView.prompts = promptsData;
  }

  public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
    try {
      const aiArgs: any = { prompt: args.prompt, systemPrompt: toolSystemPrompt };
      const reply: any = await getOpenAIModelAssistview(aiArgs, new AbortController());
      if (!reply) {
        return;
      }
      const aiData: any = JSON.parse(reply.response || '{}');
      const blocks: any[] = aiData.blocks || [{ blockType: 'text', content: 'We could not reach the AI service; please try again later.' }];
      this.generativeAIAssistView.addPromptResponse({ blocks: blocks } as any);
      this.showTools(blocks);
    } catch (error) {
      this.generativeAIAssistView.addPromptResponse('We could not reach the AI service; please try again later.');
    }
  };

  private showTools(blocks: any[]): void {
    const view: any = this.generativeAIAssistView;
    const tool: any = (blocks || []).filter((block: any) => block && block.blockType === 'tool')[0];
    const state: any = view.runtime && view.runtime.getState && view.runtime.getState();
    const threads: any = state && state.threads;
    const thread: any = threads && (threads[state.activeThreadId] || threads[Object.keys(threads)[0]]);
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
        uiId: tool.toolName + '-' + id,
        status: 'submitted',
        spec: {
          type: tool.toolName,
          title: (tool.props && tool.props.title) || tool.toolName,
          data: tool.props || {}
        }
      });
    });
    if (view.threadView && view.threadView.refresh) {
      view.threadView.refresh();
    }
  }

  public onChartResult(data: any): boolean {
    this.processChartConfig((data && data.data) || {});
    return true;
  }

  public onGridResult(data: any): boolean {
    this.processGridConfig((data && data.data) || {});
    return true;
  }

  private processChartConfig(args: any): any {
    const chartConfig = {
      dataSource: args.dataSource || args.data || [],
      xField: args.xField || args.xName,
      yField: args.yField || args.yName,
      chartType: args.chartType || args.type || 'Line',
      title: args.title || '',
      xAxisTitle: args.xAxisTitle,
      yAxisTitle: args.yAxisTitle,
      enableTooltip: args.enableTooltip,
      enableLegend: args.enableLegend
    };

    if (chartConfig.chartType === 'Pie' || chartConfig.chartType === 'Doughnut') {
      chartConfig.chartType = 'Line';
    }

    this.currentChartConfig = chartConfig;
  }

  private processGridConfig(args: any): void {
    const data = args.data || [];
    const gridConfig = {
      data: data,
      columns: args.columns || 
        (data.length ? Object.keys(data[0]).map((field: string) => {
          return {
            field: field,
            headerText: field,
            width: 150
          };
        }) : [])
    };

    this.currentGridConfig = gridConfig;
  }

}
