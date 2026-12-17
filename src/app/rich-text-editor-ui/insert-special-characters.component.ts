import { Component, ViewChild, AfterViewInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { DialogComponent, DialogModule, ButtonPropsModel } from '@syncfusion/ej2-angular-popups';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    selector: 'control-content',
    templateUrl: 'insert-special-characters.html',
    styleUrls: ['style.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [
        CommonModule,
        RichTextEditorUIModule,
        DialogModule,
        SBActionDescriptionComponent,
        SBDescriptionComponent
    ]
})
export class InsertSpecialCharactersComponent implements AfterViewInit {

    @ViewChild('defaultRTE')
    public rteEditor!: RichTextEditorUIComponent;

    @ViewChild('customTbarDialog')
    public dialog!: DialogComponent;

    private range: Range | null = null;
    private saveSelection: Range | null = null;
    private customBtn: HTMLElement | null = null;
    private activeChar: HTMLElement | null = null;

    public value: string = '<p style="margin-right:10px">The "Insert Special Characters" command is configured as the last item of the toolbar. Click on the command to show the special characters list, and then choose the character to be inserted in the editor through the public insertContent command.</p>';

    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignment', 'FontColor', 'BackgroundColor', 'NumberFormatList', 'Checklist',
            'BulletFormatList', '|', 'Link', 'Image', 'Table', '|',
            {
                id: 'custom_tbar',
                tooltipText: 'Insert Special Characters',
                actionId: 'insertSpecialCharacters',
                template: '<button class="e-tbar-btn e-btn" tabindex="-1" id="custom_tbar"  style="width:100%">'
                    + '<div class="e-tbar-btn-text" style="font-weight: 400;"> &#937;</div></button>'
            }, '|', 'Undo', 'Redo'
        ]
    };

    public dialogHeader: string = 'Special Characters';
    public dialogWidth: string = '45%';
    public dialogVisible: boolean = false;

    public dialogButtons: ButtonPropsModel[] = [
        { buttonModel: { content: 'Insert', isPrimary: true }, click: (): void => this.onInsert() },
        { buttonModel: { content: 'Cancel' }, click: (): void => this.onOverlayClick() }
    ];

    public ngAfterViewInit(): void {
        this.customBtn = this.rteEditor.element.querySelector('#custom_tbar') as HTMLElement;
        if (this.customBtn) {
            this.customBtn.onclick = (): void => {
                this.rteEditor.focusIn();
                const sel: Selection | null = window.getSelection();
                if (sel && sel.rangeCount > 0) {
                    this.range = sel.getRangeAt(0);
                }
                this.saveSelection = this.range ? this.range.cloneRange() : null;
                this.dialogVisible = true;
                this.dialog.show();
            };
        }
    }

    /**
     * Handles clicks on the special-character grid. The dialog re-renders the
     * `<ng-template #content>` into its own DOM when it opens, so this binding
     * stays live and the active class is tracked on the actual rendered node.
     */
    public onCharClick(event: MouseEvent): void {
        const target: HTMLElement | null = (event.target as HTMLElement).closest('.char_block') as HTMLElement | null;
        if (!target) {
            return;
        }
        if (this.activeChar && this.activeChar !== target) {
            this.activeChar.classList.remove('e-active');
        }
        target.classList.add('e-active');
        this.activeChar = target;
    }

    public onOverlayClick(): void {
        this.dialogOverlay();
    }

    public onInsert(): void {
        if (this.activeChar && this.saveSelection) {
            this.rteEditor.focusIn();
            const select: Selection | null = window.getSelection();
            if (select) {
                select.removeAllRanges();
                select.addRange(this.saveSelection);
            }
            (this.rteEditor as any).commands().insertContent()
                .content(this.activeChar.textContent || '')
                .apply();
        }
        this.dialogOverlay();
    }

    private dialogOverlay(): void {
        if (this.activeChar) {
            this.activeChar.classList.remove('e-active');
            this.activeChar = null;
        }
        this.dialogVisible = false;
        this.dialog.hide();
    }
    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension];
}
