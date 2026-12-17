import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, alignmentExtension, backgroundColorExtension, clearFormatExtension, fontColorExtension, imageExtension, tableExtension, checklistExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { DropDownListModule, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { VERSION_HISTORY_CONTENT } from './version-history-content';

/** A team member who can save and restore versions. */
interface SampleUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    initials: string;
    theme: string;
    avatarUrl: string;
}

@Component({
    selector: 'control-content',
    templateUrl: 'version-history.html',
    styleUrls: ['version-history.css'],
    standalone: true,
    imports: [CommonModule, RichTextEditorUIModule, DropDownListModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class VersionHistoryComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public users: SampleUser[] = [
        {
            userId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
            avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/3.png'
        },
        {
            userId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
            avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/1.png'
        },
        {
            userId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
            avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/9.png'
        }
    ];

    /** User template for the dropdown. The initials show behind the image, and the image is removed if it fails to load. */
    public userTemplate: string = '<div style="align-items: center; display: flex; gap: 8px; line-height: 30px; padding-left: 8px;">' +
        '<span style="background: ${theme}; border-radius: 50%; display: inline-flex; flex-shrink: 0; height: 24px; overflow: hidden; position: relative; width: 24px;">' +
        '<span style="align-items: center; color: #fff; display: flex; font-size: 11px; font-weight: 600; height: 100%; justify-content: center; width: 100%;">${initials}</span>' +
        '<img src="${avatarUrl}" alt="" onerror="this.remove()" style="height: 100%; left: 0; object-fit: cover; position: absolute; top: 0; width: 100%;" /></span>' +
        '<span>${displayName}</span></div>';

    public userFields: Object = { text: 'displayName', value: 'userId' };

    public value: any = VERSION_HISTORY_CONTENT;

    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'VersionHistory', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|',
            'Formats', '|', 'Link', 'ClearFormat'
        ]
    };

    public extensions = [basicExtension, alignmentExtension, backgroundColorExtension, clearFormatExtension, fontColorExtension, imageExtension, tableExtension, checklistExtension, versionHistoryExtension];

    public versionHistorySettings: any = {
        storage: new IndexedDbVersionHistoryStorage('rte-version-history-sample'),
        documentId: 'release-notes',
        user: { id: this.users[0].userId, name: this.users[0].displayName }
    };

    /**
     * Sets the selected user as the creator of new versions. The user is read for every new version,
     * so the editor does not need to be re-created.
     */
    public onUserChange(args: DropDownChangeEventArgs): void {
        const selected: SampleUser = this.users.filter((item: SampleUser): boolean => item.userId === String(args.value))[0];
        if (!selected) {
            return;
        }
        this.editor.versionHistorySettings.user = { id: selected.userId, name: selected.displayName };
        this.editor.dataBind();
    }
}
