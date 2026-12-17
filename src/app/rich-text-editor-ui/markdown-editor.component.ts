import { Component, ViewChild, AfterViewInit, OnDestroy, ElementRef, NgZone, ViewEncapsulation } from '@angular/core';
import { Browser } from '@syncfusion/ej2-base';
import { SplitterModule } from '@syncfusion/ej2-angular-layouts';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ToastUtility } from '@syncfusion/ej2-notifications';
import CodeMirror from 'codemirror';
import 'codemirror/mode/markdown/markdown';
import { RichTextEditorUIModule, RichTextEditorUIComponent, ToolbarSettingsModel, basicExtension, markdownExtension, importExportExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'markdown-editor.html',
    styleUrls: ['markdown-editor.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [RichTextEditorUIModule, SplitterModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class MarkdownEditorComponent implements AfterViewInit, OnDestroy {
    @ViewChild('editor')
    public editor!: RichTextEditorUIComponent;


    @ViewChild('sourcePane', { static: true })
    public sourcePane!: ElementRef<HTMLElement>;

    public orientation: 'Vertical' | 'Horizontal' = Browser.isDevice ? 'Vertical' : 'Horizontal';
    public paneSettings = [
        { resizable: true, size: '50%', min: '40%' },
        { min: '40%' }
    ];

    public value: string =
        '### Markdown Editor\n\n' +
        'Create and format content using the Rich Text Editor and view the corresponding Markdown source in real time.\n\n' +
        '#### Editing features\n\n' +
        '- Format text using **bold**, *italic*, and ~~strikethrough~~.\n' +
        '- Insert lists, links, images, and tables.\n\n' +
        'Use **Import Markdown** to load a Markdown file and **Export Markdown** to download the editor content.';

    public toolbarSettings: ToolbarSettingsModel = {
        enableFloating: false,
        items: [
            'Undo', 'Redo',
            '|', 'Bold', 'Italic', 'Strikethrough',
            '|', 'Formats',
            'NumberedList', 'BulletList', 'Checklist',
            '|', 'Link', 'Image', 'Table', 'CodeBlock', '|',
            'ImportMarkdown', 'ExportMarkdown'
        ]
    };

    public importExportSettings = {
        exportMarkdown: { fileName: 'markdown-editor.md' }
    };

    private preview?: CodeMirror.Editor;

    constructor(private ngZone: NgZone) {}

    public ngAfterViewInit(): void {
        this.syncPreview();
    }

    public ngOnDestroy(): void {
        this.preview?.getWrapperElement().remove();
        this.preview = undefined;
    }

    public syncPreview(): void {
        if (!this.editor || !this.sourcePane) {
            return;
        }
        const markdown = this.editor.getMarkdown();
        if (!this.preview) {
            this.ngZone.runOutsideAngular(() => {
                this.preview = CodeMirror(this.sourcePane.nativeElement, {
                    value: markdown,
                    lineNumbers: true,
                    mode: 'markdown',
                    lineWrapping: true,
                    readOnly: true
                });
            });
        } else if (this.preview.getValue() !== markdown) {
            const cursor = this.preview.getCursor();
            this.preview.setValue(markdown);
            this.preview.setCursor(cursor);
        }
    }

    public async onCopyMarkdown(): Promise<void> {
        const markdown = this.preview?.getValue() ?? this.editor.getMarkdown();
        try {
            await navigator.clipboard.writeText(markdown);
            ToastUtility.show({
                title: 'Success',
                icon: 'e-icons e-check',
                content: 'Content copied successfully.',
                position: { X: 'Right' },
                cssClass: 'e-toast-info'
            });
        } catch {
            ToastUtility.show({
                title: 'Error',
                content: 'Failed to copy content.',
                position: { X: 'Right' }
            });
        }
    }

    public extensions = [basicExtension, markdownExtension, importExportExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension];
}
