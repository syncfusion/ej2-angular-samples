import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormBuilderComponent, FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';
import { AIAssistance, AIAssistantPromptRequestArgs, AIAssistantSettingsModel, FormBuilder } from '@syncfusion/ej2-form-builder';
import { getAIResponse } from '../common/ai-service';
import { fillPrompt, generatePrompt } from './prompt';

FormBuilder.Inject(AIAssistance);

/**
 * Default FormBuilder Controller
 */
@Component({
   selector: 'control-content',
   templateUrl: 'ai-assistant.html',
   styleUrls: ['form-builder.css'],
   encapsulation: ViewEncapsulation.None,
   standalone: true,
   imports: [FormBuilderModule]
})
export class AiAssistantFormBuilderController {
    @ViewChild('formBuilder')
    private formBuilder!: FormBuilderComponent;

    public schema: any = {
        "properties": {
        },
        "layout": [],
        "settings": {
            "name": "Untitled Form",
            "width": "100%"
        }
    };

    private abortController: AbortController | null = null;

    public stopRespond = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };

    public aiAssistantSettings: AIAssistantSettingsModel = {
        enable: true,
        promptSuggestions: [
            'Create an Employee Registration form',
            'Create an Event Registration form for a technical conference'
        ],
        stopRespondingClick: this.stopRespond
    };

    public async onPromptRequest(args: AIAssistantPromptRequestArgs): Promise<void> {
        this.abortController = new AbortController();
        const prompt: string = args.source === 'build' ? generatePrompt : fillPrompt;
        args.prompt = `${args.prompt}\n\n${prompt}\n\nCurrent form schema: ${this.formBuilder.getSchema()}`;

        let response: any = await getAIResponse(args, this.abortController);
        if (response === null) {
            return;
        }

        try {
            if (typeof response === 'string') {
                response = JSON.parse(response);
            }
        } catch (error) {
            console.error('The AI response was not valid JSON.', error);
            this.formBuilder.addAIPromptResponse('The AI response was not valid JSON. Please try again.');
            return;
        }

        if (!response || typeof response !== 'object') {
            console.error('The AI response did not contain valid form data.', response);
            this.formBuilder.addAIPromptResponse('The AI response could not be processed. Please try again.');
            return;
        }

        if (args.source === 'build') {
            this.formBuilder.schema = response;
            this.formBuilder.addAIPromptResponse('The form is updated.');
        } else {
            this.formBuilder.setPreviewFormData(response);
            this.formBuilder.addAIPromptResponse('The form is filled.');
        }
    }

}
