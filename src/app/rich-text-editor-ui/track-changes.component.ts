import { ChangeDetectorRef, Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, TrackChangeAction, TrackedChangeView, basicExtension, alignmentExtension, mentionExtension, trackChangesExtension, tableExtension, imageExtension, fontColorExtension, backgroundColorExtension, checklistExtension, calloutExtension, codeBlockExtension, fontSizeExtension, fontFamilyExtension, BeforeSidebarOpenEventArgs, BeforeSidebarCloseEventArgs } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { DropDownListModule, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { CheckBoxModule, ChangeEventArgs as CheckBoxChangeEventArgs } from '@syncfusion/ej2-angular-buttons';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { TRACK_CHANGES_CONTENT } from './track-changes-content';
import { CommandExecutedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';

/** An author of the sample. Names, profile images and colours are resolved through the mention data source. */
interface SampleAgent {
    [key: string]: Object;
    agentId: string;
    displayName: string;
    initials: string;
    theme: string;
    avatarUrl: string;
}

@Component({
    selector: 'control-content',
    templateUrl: 'track-changes.html',
    styleUrls: ['track-changes.css'],
    standalone: true,
    imports: [CommonModule, RichTextEditorUIModule, DropDownListModule, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class TrackChangesComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

    public showEditor: boolean = true;

    public agents: SampleAgent[] = [
        {
            agentId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
            avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/3.png'
        },
        {
            agentId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
            avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/1.png'
        },
        {
            agentId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
            avatarUrl: 'https://ej2.syncfusion.com/demos/src/rich-text-editor/images/9.png'
        }
    ];

    /** Author template for the dropdown. The initials show behind the image, and the image is removed if it fails to load. */
    public userTemplate: string = '<div style="align-items: center; display: flex; gap: 8px; line-height: 30px; padding-left: 8px;">' +
        '<span style="background: ${theme}; border-radius: 50%; display: inline-flex; flex-shrink: 0; height: 24px; overflow: hidden; position: relative; width: 24px;">' +
        '<span style="align-items: center; color: #fff; display: flex; font-size: 11px; font-weight: 600; height: 100%; justify-content: center; width: 100%;">${initials}</span>' +
        '<img src="${avatarUrl}" alt="" onerror="this.remove()" style="height: 100%; left: 0; object-fit: cover; position: absolute; top: 0; width: 100%;" /></span>' +
        '<span>${displayName}</span></div>';

    /** Author of the editor. Changing it re-creates the editor from the current document. */
    public currentAgent: SampleAgent = this.agents[0];

    public value: any = TRACK_CHANGES_CONTENT;

    public readOnly: boolean = false;

    /** Whether reviewers can discard changes. Accepting is always allowed. */
    public canDiscard: boolean = true;

    // Re-creating the editor on an author switch closes its sidebar, so the open state is kept here.
    public isChangesPanelOpen: boolean = false;

    // Re-creating the editor on an author switch resets tracking, so the on/off state is kept here.
    // It is updated only from the commandExecuted event, so it always matches the editor.
    private isTrackingOn: boolean = false;


    public mentionSettings: any = {
        dataSource: this.agents,
        fields: { text: 'displayName', value: 'agentId', color: 'theme', avatarUrl: 'avatarUrl' }
    };

    public trackChangesSettings: any = {
        user: { id: this.currentAgent.agentId, name: this.currentAgent.displayName, color: this.currentAgent.theme, avatarUrl: this.currentAgent.avatarUrl },
        canResolve: (change: TrackedChangeView, action: TrackChangeAction): boolean => this.canResolve(change, action)
    };

    public toolbarSettings: ToolbarSettingsModel = {
        items: [
            'TrackChanges', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
            'Formats', 'Alignment', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Table', 'Image', '|',
            'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'Callout', 'Quote', 'CodeBlock'
        ]
    };

    public extensions = [
        basicExtension, alignmentExtension, mentionExtension, trackChangesExtension, tableExtension, imageExtension,
        fontColorExtension, backgroundColorExtension, checklistExtension, calloutExtension, codeBlockExtension,
        fontSizeExtension, fontFamilyExtension
    ];

    public userFields: Object = { text: 'displayName', value: 'agentId' };

    /**
     * Allows accepting any change, and discarding only when the reviewer option is ticked.
     */
    public canResolve(change: TrackedChangeView, action: TrackChangeAction): boolean {
        return action === 'accept' || this.canDiscard;
    }

    /**
     * Returns the sample author with the given id.
     */
    private agentOf(id: string): SampleAgent {
        return this.agents.filter((item: SampleAgent): boolean => item.agentId === id)[0];
    }

    /**
     * Re-creates the editor for the selected author. The author is read when the extension is bound,
     * so the editor is re-created from the current document and the tracking and sidebar state is restored.
     */
    public onUserChange(args: DropDownChangeEventArgs): void {
        const agent: SampleAgent = this.agentOf(String(args.value));
        if (!agent) {
            return;
        }
        const document: any = this.editor.getDocument();
        this.currentAgent = agent;
        this.trackChangesSettings = {
            user: { id: agent.agentId, name: agent.displayName, color: agent.theme, avatarUrl: agent.avatarUrl },
            canResolve: (change: TrackedChangeView, action: TrackChangeAction): boolean => this.canResolve(change, action)
        };
        this.value = document;
        this.showEditor = false;
        this.cdr.detectChanges();
        this.showEditor = true;
        this.cdr.detectChanges();
        this.restoreEditorState();
    }

    /**
     * Restores the Changes panel state on the re-created editor.
     */
    private restoreEditorState(): void {
        if (!this.editor || !this.editor.ui) {
            return;
        }
        if (this.isTrackingOn) {
            this.editor.ui.trackChanges.enableTrackChanges();
        }
        // Read-only is applied after tracking is restored, because the editor ignores enable while read-only.
        this.editor.readOnly = this.readOnly;
        if (this.isChangesPanelOpen) {
            this.editor.ui.trackChanges.showChangesPanel();
        }
    }

    public onBeforeSidebarOpen(args: BeforeSidebarOpenEventArgs): void {
        if (args.panelId === 'trackChanges') {
            this.isChangesPanelOpen = true;
        }
    }

    public onBeforeSidebarClose(args: BeforeSidebarCloseEventArgs): void {
        if (args.panelId === 'trackChanges') {
            this.isChangesPanelOpen = false;
        }
    }

    public onCommandExecuted(args: CommandExecutedEventArgs): void {
        if (args.command === 'enableTrackChanges' || args.command === 'disableTrackChanges') {
            this.isTrackingOn = args.command === 'enableTrackChanges';
        }
    }

    public onReadOnlyChange(args: CheckBoxChangeEventArgs): void {
        this.readOnly = args.checked;
        if (this.editor) {
            this.editor.readOnly = this.readOnly;
        }
    }

    public onReviewerChange(args: CheckBoxChangeEventArgs): void {
        this.canDiscard = args.checked;
        // A new canResolve function refreshes the Discard buttons on the cards.
        this.editor.trackChangesSettings.canResolve = (change: TrackedChangeView, action: TrackChangeAction): boolean => this.canResolve(change, action);
        this.editor.dataBind();
    }
}
