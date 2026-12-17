import { ChangeDetectorRef, Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, formatPainterExtension, alignmentExtension,
    indentOutdentExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension,
    fontColorExtension, backgroundColorExtension
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { FORMAT_PAINTER_CONTENT } from './format-painter-content';

@Component({
    selector: 'control-content',
    templateUrl: 'format-painter.html',
    styleUrls: ['format-painter.css'],
    standalone: true,
    imports: [CommonModule, FormsModule, RichTextEditorUIModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class FormatPainterComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

    public showEditor: boolean = true;

    public value: any = FORMAT_PAINTER_CONTENT;

    public formatPainterSettings: any = {};

    public includeMarks: string = '';
    public includeBlocks: string = '';
    public includeAttributes: string = '';
    public excludeMarks: string = '';
    public excludeBlocks: string = '';
    public excludeAttributes: string = '';

    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'FormatPainter', '|',
            'Undo', 'Redo', '|',
            'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
            'Formats', 'Alignment', '|', 'Quote', 'BulletList', 'NumberedList', 'Checklist', '|',
            'Indent', 'Outdent', '|', 'Link', 'Image', 'Table', '|', 'InlineCode', 'SourceCode', '|',
            'FontName', 'FontSize', 'FontColor', 'BackgroundColor'
        ]
    };

    public extensions = [
        basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
        imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension,
        fontColorExtension, backgroundColorExtension
    ];

    /**
     * Re-creates the editor with the current content and the Format Painter settings from the text boxes.
     */
    public onApply(): void {
        this.value = this.editor.getDocument();
        this.formatPainterSettings = {
            include: this.readFilter(this.includeMarks, this.includeBlocks, this.includeAttributes),
            exclude: this.readFilter(this.excludeMarks, this.excludeBlocks, this.excludeAttributes)
        };
        this.showEditor = false;
        this.cdr.detectChanges();
        this.showEditor = true;
    }

    /**
     * Builds an include or exclude filter. Empty parts are left out, so they do not restrict the Format Painter.
     */
    private readFilter(marks: string, blocks: string, attributes: string): Object {
        const filter: any = {};
        const markList: string[] = this.parseList(marks);
        const blockList: string[] = this.parseList(blocks);
        const attributeMap: Record<string, string[]> = this.parseAttributes(attributes);
        if (markList.length > 0) {
            filter.marks = markList;
        }
        if (blockList.length > 0) {
            filter.blocks = blockList;
        }
        if (Object.keys(attributeMap).length > 0) {
            filter.attributes = attributeMap;
        }
        return filter;
    }

    /**
     * Splits a comma separated value into trimmed, non-empty names.
     */
    private parseList(value: string): string[] {
        return (value || '').split(',').map((item: string): string => item.trim()).filter((item: string): boolean => item.length > 0);
    }

    /**
     * Parses `mark:attribute` pairs into the attribute map of a filter.
     */
    private parseAttributes(value: string): Record<string, string[]> {
        const attributes: Record<string, string[]> = {};
        this.parseList(value).forEach((entry: string): void => {
            const separator: number = entry.indexOf(':');
            if (separator > 0) {
                const name: string = entry.substring(0, separator).trim();
                attributes[name] = (attributes[name] || []).concat(entry.substring(separator + 1).trim());
            }
        });
        return attributes;
    }
}
