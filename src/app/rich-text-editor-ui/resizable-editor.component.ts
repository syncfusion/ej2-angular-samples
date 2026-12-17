import { Component, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, resizeExtension, backgroundColorExtension, fontColorExtension, tableExtension, checklistExtension, imageExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'resizable-editor.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class ResizableEditorComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public valueFormat: 'html' | 'markdown' = 'html';

    public value: string =
        '<h3>Resizable Modern Rich Text Editor</h3>' +
        '<p>The Modern Rich Text Editor provides a flexible editing experience with a resizable workspace. ' +
        'You can adjust the editor dimensions to accommodate different types of content and improve your editing workflow.</p>' +
        '<h4>How to Resize</h4>' +
        '<p>Drag the resize handle located at the <strong>bottom-right corner</strong> of the editor to adjust its width and height. ' +
        'The editor automatically adapts to the new dimensions while preserving your content and formatting.</p>' +
        '<h4>Key Features</h4>' +
        '<ul>' +
        '<li><strong>Flexible dimensions:</strong> Resize the editor horizontally, vertically, or in both directions.</li>' +
        '<li><strong>Minimum size:</strong> Prevent the editor from becoming too small for comfortable editing.</li>' +
        '<li><strong>Maximum size:</strong> Control how large the editor can grow within the layout.</li>' +
        '<li><strong>Content preservation:</strong> Maintain existing text and formatting while resizing.</li>' +
        '</ul>' +
        '<h4>Try It Yourself</h4>' +
        '<p>Resize the editor using the handle at the bottom-right corner. ' +
        'Experiment with different dimensions and observe how the content adjusts to the available space. ' +
        'You can also edit this text using the formatting options available in the toolbar.</p>';

    public tools: ToolbarSettingsModel = {
        items: [ 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Formats', '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'HorizontalLine', 'Link', 'Table', 'Image' ]
    };

    public resizeSettings: any = {
        direction: 'both',
        minWidth: 300,
        minHeight: 150,
        maxHeight: 600
    };

    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [basicExtension, resizeExtension, backgroundColorExtension, fontColorExtension, tableExtension, checklistExtension, imageExtension];
}
