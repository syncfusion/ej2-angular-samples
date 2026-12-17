import { Component, ViewEncapsulation, ViewChild, Inject } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ValueFormat, ClearFormatSettingsModel, ImageSettingsModel, standardExtension, trackChangesExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage, commentsExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { FULL_FEATURED_CONTENT } from './full-featured-content';

const hostUrl: string = 'https://services.syncfusion.com/angular/production/';

/** A user that can be mentioned in the editor. */
interface MentionUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    avatarUrl: string;
}

@Component({
    selector: 'control-content',
    templateUrl: 'full-featured-editing.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent],
})
export class FullFeaturedEditingComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public value: ValueFormat = FULL_FEATURED_CONTENT;

    public tools = {
        type: 'MultiRow',
        items: [ 'Undo', 'Redo', '|', 'AddComment', 'ViewComments', '|', 'VersionHistory', 'TrackChanges', '|', 'FindReplace', '|', 'Import', 'Export', '|',
            'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Video', 'Audio', 'Table',
            'CodeBlock', 'HorizontalLine', 'Quote', 'Collapsible', '|', 'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
            'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor',
            'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'FormatPainter', 'ClearFormat', '|',
            'EmojiPicker', 'SourceCode', 'FullScreen', 'Print' ]
    };

    public quickTools = {
        table: [ 'Row', 'Column', 'MergeCells', '|', 'TableProperties', 'CellProperties', 'Styles', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|', 'Remove' ],
        text: ['AddComment', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|', 'Formats', '|', 'Link', 'Table', 'Image', '|', 'FormatPainter', 'ClearFormat']
    };
    
    public commentSettings = {
        user: { id: 'alex-morgan', name: 'Alex Morgan', color: '#6750A4' },
        documentId: 'comments-review'
    };

    public trackChangesSettings = {
        user: { id: 'maria', name: 'Maria', color: '#6750A4', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/1.png' }
    };


    public versionHistorySettings: any = {
        storage: new IndexedDbVersionHistoryStorage('rte-full-featured-sample'),
        documentId: 'full-featured-editing'
    };

    public clearFormatSettings: ClearFormatSettingsModel = {
        clearInlineFormat: true,
        clearBlockFormat: true,
        clearProtectedFormat: true
    };

    public imageSettings: ImageSettingsModel = {
        uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
        imageUrl: hostUrl + 'RichTextEditor/'
    };

    public importExportSettings: any = {
        importWord: { serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord' },
        exportWord: { serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx', fileName: 'rich-text-editor-ui.docx' },
        exportPDF: { serviceUrl: hostUrl + 'api/RichTextEditor/ExportToPdf', fileName: 'rich-text-editor-ui.pdf' }
    };

    public mentionUsers: MentionUser[] = [
        { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/1.png' },
        { userId: 'liam', displayName: 'Liam Carter', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/2.png' },
        { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/3.png' },
        { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/4.png' },
        { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/5.png' },
        { userId: 'noah', displayName: 'Noah Patel', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/6.png' }
    ];

    /** Suggestion template: the avatar followed by the name of the user. Sizing is inline so no stylesheet is needed. */
    public userTemplate: string = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:24px;height:24px;min-width:24px;border-radius:50%;overflow:hidden;">' +
        '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

    public mentionSettings: any = {
        dataSource: this.mentionUsers,
        fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
        itemTemplate: this.userTemplate
    };

    constructor(@Inject('sourceFiles') sourceFiles: any) {
        sourceFiles.files = ['full-featured-content.ts'];
    }
    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [standardExtension, versionHistoryExtension, trackChangesExtension, commentsExtension];
}
