import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { defaultSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-agent.html',
    styleUrls: ['ai-agent.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistAgentComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-agent.html',
            'ai-agent.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('agentAIAssistView')
    public agentAIAssistView: AIAssistViewComponent;
    public showPlanProgress: boolean = true;
    public promptSuggestions: string[] = [
        'Plan a reply to the quoted answer',
        'Turn this quote into an action plan'
    ];
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;
    private planTimer: any;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        this.clearPlanTimer();
        const quote = (args as any).quote ? String((args as any).quote).trim() : '';
        const planId = await (this.agentAIAssistView as any).proposePlan({
            title: quote ? 'Plan for the quoted reply' : 'Agent plan',
            items: [
                'Read the quoted answer',
                'Draft a focused reply',
                'Check the reply against the quote'
            ]
        });
        if (!planId) {
            const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
            if (result) {
                this.agentAIAssistView.addPromptResponse(result.response, true);
            }
        }
        this.agentAIAssistView.promptSuggestions = defaultSuggestions;
    };

    public onPlanChanged = (args: any): void => {
        if (!args || args.eventName !== 'planDecision' || !args.payload) {
            return;
        }
        if (args.payload.approved) {
            this.workThroughPlan(args.payload.planId, args.payload.items);
        } else {
            this.agentAIAssistView.addPromptResponse('Plan rejected' + (args.payload.feedback ? ': ' + args.payload.feedback : '.'));
        }
    };

    private workThroughPlan(planId: string, items: any[]): void {
        this.clearPlanTimer();
        const steps = (items || []).map((item: any, index: number) => {
            return typeof item === 'string' ? { id: 'step-' + (index + 1), text: item } : item;
        });
        let index = 0;
        const advance = () => {
            if (this.abortController && this.abortController.signal.aborted) {
                return;
            }
            if (index > 0) {
                (this.agentAIAssistView as any).updatePlanItem(planId, steps[index - 1].id, 'complete');
            }
            if (index >= steps.length) {
                const list = steps.map((step: any) => step.text).join('\n');
                this.agentAIAssistView.addPromptResponse('The approved plan is complete.\n' + list);
                return;
            }
            (this.agentAIAssistView as any).updatePlanItem(planId, steps[index].id, 'in_progress');
            index += 1;
            this.planTimer = setTimeout(advance, 700);
        };
        advance();
    }

    public stopRespondingClick = (): void => {
        this.clearPlanTimer();
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    private clearPlanTimer(): void {
        if (this.planTimer) {
            clearTimeout(this.planTimer);
            this.planTimer = null;
        }
    }
}
