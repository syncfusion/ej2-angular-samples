import { Component, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, standardExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { PASTE_CLEANUP_CONTENT } from './paste-cleanup-content';

@Component({
    selector: 'control-content',
    templateUrl: 'paste-cleanup.html',
    standalone: true,
    imports: [RichTextEditorUIModule, DropDownListModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class PasteCleanupComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public value: any = PASTE_CLEANUP_CONTENT;

    public pasteCleanupSettings: any = {
        prompt: true,
        plainText: false,
        keepFormat: false
    };

    public formatData: { [key: string]: Object }[] = [
        { text: 'Prompt', value: 'prompt' },
        { text: 'Plain Text', value: 'plainText' },
        { text: 'Keep Format', value: 'keepFormat' },
        { text: 'Clean Format', value: 'cleanFormat' }
    ];

    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'Undo', 'Redo', '|',
            'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
            'FontColor', 'BackgroundColor', '|',
            'Formats', 'Alignment', '|',
            'Link', 'Image', 'Table', '|',
            'NumberedList', 'BulletList', 'Checklist', '|',
            'Quote', 'SourceCode'
        ]
    };

    public onFormatChange(args?: any): void {
        if (!args || !this.editor) {
            return;
        }
        const settings = this.editor.pasteCleanupSettings as any;
        const selected: string = args.value;
        if (selected === 'prompt') {
            settings.prompt = true;
            settings.plainText = false;
        } else if (selected === 'plainText') {
            settings.prompt = false;
            settings.plainText = true;
        } else if (selected === 'keepFormat') {
            settings.prompt = false;
            settings.plainText = false;
            settings.keepFormat = true;
        } else if (selected === 'cleanFormat') {
            settings.prompt = false;
            settings.plainText = false;
            settings.keepFormat = false;
        }
    }

    public onSettingBlur(e: Event, property: string): void {
        const value = (e.target as HTMLInputElement).value.trim();
        if (value !== '') {
            const items = value.split(',').map((item: string) => item.trim().replace(/^['"]|['"]$/g, '')).filter((item: string) => item !== '');
            (this.editor.pasteCleanupSettings as any)[property] = items;
        }
    }

    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [standardExtension];
}
