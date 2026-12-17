import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ToastComponent, ToastModule } from '@syncfusion/ej2-angular-notifications';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, ValueFormat, alignmentExtension, backgroundColorExtension, basicExtension, checklistExtension, counterExtension, fontColorExtension, imageExtension, sourceCodeExtension, subscriptExtension, superscriptExtension, tableExtension} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'template-driven.html',
    styleUrls: ['forms.css'],
    standalone: true,
    imports: [FormsModule, RichTextEditorUIModule, ToastModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class TemplateDrivenComponent {

    @ViewChild('rteRef')
    public rteRef: RichTextEditorUIComponent;

    @ViewChild('formToast')
    public formToast: ToastComponent;

    @ViewChild('rteForm')
    public rteForm: NgForm;
    public value: string = null;
    public valueFormat: ValueFormat = 'html';

    public rteCreated(): void {
        this.rteRef.focusIn();
    }

    public onSubmit(): void {
        this.showToast('Template Driven Form', 'Form submitted successfully.');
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
