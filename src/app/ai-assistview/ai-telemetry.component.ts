import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import {
    AIAssistViewModule,
    AIAssistViewComponent,
    PromptRequestEventArgs,
} from '@syncfusion/ej2-angular-interactive-chat';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { telemetrySuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-telemetry.html',
    styleUrls: ['ai-telemetry.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class AIAssistTelemetryComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-telemetry.html',
            'ai-telemetry.component.css',
            'promptResponseData.ts'
        ];
    }

    @ViewChild('telemetryAIAssistView')
    public telemetryAIAssistView: AIAssistViewComponent | undefined;
    public promptSuggestions: string[] = [...telemetrySuggestions];
    private abortController?: AbortController;

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const result: any = await getOpenAIModelAssistview(args as any, this.abortController);
        if (this.telemetryAIAssistView && result) {
            this.telemetryAIAssistView.addPromptResponse(result.response, true);
            this.telemetryAIAssistView.promptSuggestions = [...telemetrySuggestions];
        }
    };
}
