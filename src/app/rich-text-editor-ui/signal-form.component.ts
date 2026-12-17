
import { Component, ViewChild, signal } from '@angular/core';
import { FieldTree, FormField, form, required, validate } from '@angular/forms/signals';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ToastComponent, ToastModule } from '@syncfusion/ej2-angular-notifications';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, ValueFormat, alignmentExtension, backgroundColorExtension, basicExtension, checklistExtension, counterExtension, fontColorExtension, imageExtension, sourceCodeExtension, subscriptExtension, superscriptExtension, tableExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

interface FeedbackModel {
    editor: string;
}

@Component({
    selector: 'control-content',
    templateUrl: 'signal-form.html',
    styleUrls: ['forms.css'],
    standalone: true,
    imports: [ RichTextEditorUIModule, ToastModule, ButtonModule, FormField, SBActionDescriptionComponent, SBDescriptionComponent ]
})
export class SignalFormComponent {

    @ViewChild('rteRef')
    public rteRef: RichTextEditorUIComponent;

    @ViewChild('formToast')
    public formToast: ToastComponent;
    public readonly model = signal<FeedbackModel>({
        editor: ''
    });

    public readonly rteForm: FieldTree<FeedbackModel> = form(
        this.model,
        (path) => {
            required(path.editor, {
                message: 'Value is required.'
            });
            validate(path.editor, (ctx) => {
                const value: string = ctx.value() || '';
                const textContent: string = value
                    .replace(/<[^>]*>/g, '')
                    .replace(/&nbsp;/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();
                return textContent.length >= 20
                    ? undefined
                    : {
                        kind: 'minLength',
                        message: 'Please enter at least 20 characters of content.'
                    };
            });
        }
    );

    public valueFormat: ValueFormat = 'html';
    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'Undo', 'Redo', '|',
            'Bold', 'Italic', 'Underline', 'Strikethrough',
            'Subscript', 'Superscript', '|',
            'FontColor', 'BackgroundColor', '|',
            'Formats', 'Alignment', '|',
            'Link', 'Image', 'Table', '|',
            'NumberedList', 'BulletList', 'Checklist', '|',
            'Quote', 'SourceCode'
        ]
    };
    public extensions = [basicExtension,counterExtension,alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension];

    public rteCreated(): void {
        this.rteRef.focusIn();
    }

    public onSubmit(): void {
        if (!this.rteForm().valid()) {
            return;
        }
        this.showToast(
            'Signal Form',
            'Form submitted successfully.'
        );
    }

    public onReset(): void {
        this.rteForm().reset({
            editor: ''
        });
    }

    private showToast(title: string, message: string): void {
        this.formToast?.show({
            title,
            content: message,
            cssClass: 'e-toast-success'
        });
    }
}
