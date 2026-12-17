import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension,
    sourceCodeExtension
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

/** A user that can be mentioned in the editor. */
interface MentionUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    avatarUrl: string;
}

@Component({
    selector: 'control-content',
    templateUrl: 'mention.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class MentionComponent {

    public value: string =
        '<h3>Mention in Modern Rich Text Editor</h3>' +
        '<p>Hello <span data-mention-id="maria">@Maria Garcia</span>, welcome to the mention demo of the Modern Rich Text Editor.</p>' +
        '<p>Type @ and select a user from the suggestion list to mention them.</p>';

    public mentionUsers: MentionUser[] = [
        { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/1.png' },
        { userId: 'liam', displayName: 'Liam Carter', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/2.png' },
        { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/3.png' },
        { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/4.png' },
        { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/5.png' },
        { userId: 'noah', displayName: 'Noah Patel', avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/6.png' }
    ];

    /** Suggestion template: the avatar followed by the name of the user. Sizing is inline so no stylesheet is needed. */
    public userTemplate: string = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:28px;height:28px;min-width:28px;border-radius:50%;overflow:hidden;">' +
        '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

    public mentionSettings: any = {
        dataSource: this.mentionUsers,
        fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
        itemTemplate: this.userTemplate,
        popupWidth: '200px'
    };

    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'Undo', 'Redo', '|',
            'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
            'Formats', 'Quote', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Table', '|',
            'InlineCode', 'SourceCode'
        ]
    };

    public extensions = [basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension];
}
