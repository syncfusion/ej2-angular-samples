import { Component, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ValueFormat, basicExtension, fullScreenExtension, markdownExtension, backgroundColorExtension, fontColorExtension, imageExtension, videoExtension, tableExtension, checklistExtension, audioExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'properties.html',
    styleUrls: ['properties.css'],
    standalone: true,
    imports: [ RichTextEditorUIModule, DropDownListModule, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent ]
})
export class PropertiesComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;
    public value: string = '<p>Welcome to Rich Text Editor</p>';
    public valueFormat: ValueFormat = 'html';
    public outputValue: string = '';
    public enablePersistence: boolean = true;
    public valueFormatData: { [key: string]: Object }[] = [
        { text: 'HTML', value: 'html' },
        { text: 'JSON', value: 'json' },
        { text: 'MARKDOWN', value: 'markdown' }
    ]
    public fullScreenModeData: { [key: string]: Object }[] = [
        { text: 'Full View', value: 'fullView' },
        { text: 'Document', value: 'document' }
    ];
    public fullScreenMode: string = 'fullView';

    public tools = {
        items: ['Bold', 'Italic', 'Underline', 'Strikethrough', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Video', 'Audio', 'Table', '|', 'Undo', 'Redo', 'FullScreen']
    };

    public onEditorChange(): void {
        this.log(this.editor.value);
    }

    public onValueFormatChange(args: any): void {
        const currentValue: string = this.editor.value as string;
        this.valueFormat = args.value as ValueFormat;
        this.editor.valueFormat = this.valueFormat;
        this.editor.value = currentValue;
        this.editor.dataBind();
        this.value = this.editor.value as string;
        this.log(this.editor.value);
    }

    public onFullScreenModeChange(args: any): void {
        this.fullScreenMode = args.value;
        this.editor.fullScreenMode = args.value;
        this.editor.dataBind();
    }

    public onEnableChange(args: any): void {
        this.editor.enabled = args.checked;
    }

    public onReadOnlyChange(args: any): void {
        this.editor.readOnly = args.checked;
    }

    public onEnableRtlChange(args: any): void {
        this.editor.enableRtl = args.checked;
    }

    public onEnablePersistenceChange(args: any): void {
        this.enablePersistence = args.checked;
        this.editor.enablePersistence = this.enablePersistence;
        this.editor.dataBind();
    }

    private log(value: unknown): void {
        this.outputValue =
            value === undefined || value === null
                ? String(value)
                : typeof value === 'string'
                    ? value
                    : JSON.stringify(value, null, 2);
    }

    public ngAfterViewInit(): void {
        this.log(this.editor.value);
    }
    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [basicExtension, videoExtension, audioExtension, fullScreenExtension, markdownExtension, backgroundColorExtension, fontColorExtension, imageExtension, videoExtension, tableExtension, checklistExtension];
}
