import { Component, ViewEncapsulation, ViewChild, Inject } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ValueFormat, basicExtension, commentsExtension, subscriptExtension,
superscriptExtension, fontColorExtension, backgroundColorExtension, alignmentExtension, imageExtension,
tableExtension, fontFamilyExtension, findReplaceExtension, fontSizeExtension, clearFormatExtension, formatPainterExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { INLINE_EDITING_CONTENT } from './inline-editing-content';

@Component({
    selector: 'control-content',
    templateUrl: 'inline-editing.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class InlineEditingComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public value: ValueFormat = INLINE_EDITING_CONTENT;

    public tools = {
        enable: false
    };

    public quickToolbarSettings = {
        text: [
            'Undo', 'Redo', '|',
            'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
            'FontColor', 'BackgroundColor', '|',
            'Formats', 'Alignment', '|',
            'Table', 'Image', 'Link', '|',
            'FontName', 'FontSize', '|',
            'AddComment', '|', 'FindReplace', '|',
            'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
            'Subscript', 'Superscript', '|', 'FormatPainter', 'ClearFormat'
        ]
    };

    public commentSettings = {
        user: { id: 'alex-morgan', name: 'Alex Morgan', color: '#6750A4' },
        documentId: 'comments-review'
    };

    constructor(@Inject('sourceFiles') sourceFiles: any) {
        sourceFiles.files = ['inline-editing-content.ts'];
    }
    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [basicExtension, commentsExtension, subscriptExtension, superscriptExtension, 
        fontColorExtension, backgroundColorExtension, alignmentExtension,
        imageExtension, tableExtension, fontFamilyExtension, findReplaceExtension, fontSizeExtension, clearFormatExtension, formatPainterExtension];
}
