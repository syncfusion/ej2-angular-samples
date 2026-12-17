import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ToastComponent, ToastModule } from '@syncfusion/ej2-angular-notifications';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { alignmentExtension, backgroundColorExtension, basicExtension, checklistExtension, counterExtension, fontColorExtension, imageExtension, RichTextEditorUIComponent, RichTextEditorUIModule, sourceCodeExtension, subscriptExtension, superscriptExtension, tableExtension, ToolbarSettingsModel, ValueFormat } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    selector: 'control-content',
    templateUrl: 'reactive-form.html',
    styleUrls: ['forms.css'],
    standalone: true,
    imports: [ReactiveFormsModule, RichTextEditorUIModule, ToastModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class ReactiveFormComponent {

    @ViewChild('rteRef')
    public rteRef: RichTextEditorUIComponent;

    @ViewChild('formToast')
    public formToast: ToastComponent;
    public rteForm: FormGroup;
    public valueFormat: ValueFormat = 'html';

    constructor() {
        this.rteForm = new FormGroup({
            editor: new FormControl('', {
                nonNullable: true,
                validators: [Validators.required, this.contentValidator()]
            })
        });
    }

    public rteCreated(): void {
        this.rteRef.focusIn();
    }

    public onSubmit(): void {
        this.showToast('Reactive Form', 'Form submitted successfully.');
    }

    public onReset(): void {
        this.rteForm.reset();
    }

    public contentValidator(): ValidatorFn {
        return (control) => {
            const htmlContent: string = control.value || '';
            const textContent: string = htmlContent
                .replace(/<[^>]*>/g, '')
                .replace(/&nbsp;|&#160;/gi, ' ')
                .replace(/\s+/g, ' ')
                .trim();
            return textContent.length >= 20
                ? null
                : { minLength: true };
        };
    }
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
    public extensions = [basicExtension, counterExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension];

    private showToast(title: string, message: string): void {
        if (this.formToast) {
            this.formToast.show({
                title,
                content: message,
                cssClass: 'e-toast-success'
            });
        }
    }
}
