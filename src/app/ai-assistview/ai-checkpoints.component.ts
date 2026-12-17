import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-checkpoints.html',
    styleUrls: ['ai-checkpoints.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistCheckpointsComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-checkpoints.html',
            'ai-checkpoints.component.css'
        ];
    }

    @ViewChild('checkpointsAIAssistView')
    public checkpointsAIAssistView: AIAssistViewComponent;
    public showCheckpoints: boolean = true;
    public promptSuggestions: string[] = [
        'Rewrite the title, then add a features list',
        'Make the README friendlier'
    ];
    public conversationStorage: string = 'Memory';
    private abortController?: AbortController;
    private readme: string = 'Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.';
    private snapshots: { [key: string]: string } = {};
    private snapshotCount: number = 0;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const prompt = (args.prompt || '').toLowerCase();
        if (prompt.indexOf('title') !== -1 || prompt.indexOf('features') !== -1) {
            this.applyEdit('rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
            this.applyEdit('add a features list', this.readme + '\n\nFeatures\n- Nearby trail search\n- Shared route planning\n- Progress tracking');
        } else if (prompt.indexOf('friend') !== -1) {
            this.applyEdit('make the README friendlier', 'Welcome to Trailhop\n\nTrailhop is a friendly way to find hiking trails near you, plan routes with friends and track your progress.');
        }
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.checkpointsAIAssistView && result && result.response) {
            (this.checkpointsAIAssistView as any).addCheckpoint('Response ready');
            this.checkpointsAIAssistView.addPromptResponse(result.response, true);
        }
        if (this.checkpointsAIAssistView) {
            this.checkpointsAIAssistView.promptSuggestions = [
                'Rewrite the title, then add a features list',
                'Make the README friendlier'
            ];
        }
    };

    public onCheckpointRestore = (args: any): void => {
        if (!args || this.snapshots[args.checkpointId] === undefined) {
            if (args) {
                args.cancel = true;
            }
            return;
        }
        this.readme = this.snapshots[args.checkpointId];
    };

    private saveCheckpoint(label: string): string {
        this.snapshotCount += 1;
        const id = 'readme-' + this.snapshotCount;
        this.snapshots[id] = this.readme;
        (this.checkpointsAIAssistView as any).addCheckpoint(label, id);
        return id;
    }

    private applyEdit(change: string, text: string): void {
        const before = this.readme;
        this.saveCheckpoint('Before: ' + change);
        this.readme = text;
        (this.checkpointsAIAssistView as any).addDiff({ path: 'README.md', before: before, after: this.readme });
    }

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
