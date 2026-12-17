import { Component, ViewChild } from '@angular/core';
import { RichTextEditorUIModule, RichTextEditorUIComponent, ToolbarSettingsModel, basicExtension, slashCommandExtension, checklistExtension, collapsibleExtension, calloutExtension, imageExtension, tableExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, subscriptExtension, superscriptExtension, sourceCodeExtension, SlashCommandSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'slash-commands.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class SlashCommandsComponent {
    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;


    public placeholder: string = 'Type "/" and choose format.';

    private meetingNotes: string =
        '<h3>Meeting Notes</h3>' +
        '<table style="width:100%; border-collapse: collapse;" border="1">' +
        '<tbody>' +
        '<tr><td><strong>Attendees</strong></td><td></td></tr>' +
        '<tr><td><strong>Date & Time</strong></td><td></td></tr>' +
        '<tr><td><strong>Agenda</strong></td><td></td></tr>' +
        '<tr><td><strong>Discussed Items</strong></td><td></td></tr>' +
        '<tr><td><strong>Action Items</strong></td><td></td></tr>' +
        '</tbody>' +
        '</table>';

    private signature: string =
        '<p></p>' +
        '<p>Warm regards,</p>' +
        '<p>John Doe<br>Event Coordinator<br>ABC Company</p>';


    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'Collapsible', 'SourceCode'
        ]
    };

    public slashCommandSettings: SlashCommandSettingsModel = {
        items: [
            'Paragraph', 'Heading 1', 'Heading 2', 'Heading 3', 'Heading 4',
            'NumberedList', 'BulletList', 'Checklist', 'Blockquote', 'Table',
            'Link', 'Image', 'Collapsible Paragraph', 'Collapsible Heading 1',
            'Collapsible Heading 2', 'Collapsible Heading 3', 'Collapsible Heading 4',
            'Info', 'Warning', 'Error', 'Success', 'Note',
            {
                text: 'Meeting Notes',
                description: 'Insert a meeting note template',
                type: 'Custom',
                command: 'MeetingNotes',
                iconCss: 'e-icons e-description'
            }, {
                text: 'Signature',
                description: 'Insert a signature template',
                type: 'Custom',
                command: 'Signature',
                iconCss: 'e-icons e-user'
            }
        ],
        itemSelect: this.onSlashCommandItemSelect.bind(this)
    };

    public onSlashCommandItemSelect(args: any): void {
        switch (args.itemData.command) {
            case 'MeetingNotes':
                (this.editor as any).commands().insertContent().content(this.meetingNotes).apply();
                break;
            case 'Signature':
                (this.editor as any).commands().insertContent().content(this.signature).apply();
                break;
        }
    }

    public extensions = [basicExtension, slashCommandExtension, checklistExtension, collapsibleExtension, calloutExtension, imageExtension, tableExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, subscriptExtension, superscriptExtension, sourceCodeExtension];
}
