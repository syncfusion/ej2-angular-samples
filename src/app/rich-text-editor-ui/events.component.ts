import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { standardExtension, RichTextEditorUIComponent, RichTextEditorUIModule, SlashCommandItemSelectArgs, ChangeEventArgs, FocusEventArgs, BlurEventArgs, BeforeDialogOpenEventArgs, BeforeDialogCloseEventArgs, BeforeFileUploadEventArgs, BeforeFileDropEventArgs, FileRemovingEventArgs, FileSelectedEventArgs, FileUploadFailedEventArgs, FileUploadSuccessEventArgs, FileUploadingEventArgs, SlashCommandSettingsModel, ImageSettingsModel } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { ToolbarItemClickedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/richtexteditor-ui/model/toolbar-settings';
import { BeforeCommandExecuteEventArgs, CommandExecutedEventArgs, BeforeKeyActionEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

interface EventLogEntry {
    prefix: string;
    bold: string;
    suffix: string;
}

const hostUrl: string = 'https://services.syncfusion.com/angular/production/';

@Component({
    selector: 'control-content',
    templateUrl: 'events.html',
    styleUrls: ['events.css'],
    standalone: true,
    imports: [CommonModule, RichTextEditorUIModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent],
})
export class EventsComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public eventLog: EventLogEntry[] = [];

    public tools = {
        items: [
            'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|',
            'Link', 'Image', 'Video', 'Audio', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|',
            'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
            'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|',
            'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|',
            'Superscript', 'Subscript', '|', 'ClearFormat'],
        itemClicked: this.onItemClick.bind(this)
    };

    public slashCommandSettings: SlashCommandSettingsModel = {
        itemSelect: this.onSlashCommandItemSelect.bind(this)
    };

    public imageSettings: ImageSettingsModel = {
        uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
        imageUrl: hostUrl + 'RichTextEditor/'
    };

    private pushLog(entry: EventLogEntry): void {
        this.eventLog.unshift(entry);
    }

    public onCreated(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'create', suffix: ' event called' });
    }

    public onDestroyed(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'destroyed', suffix: ' event called' });
    }

    public onFocused(args: FocusEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'focus', suffix: ' event called' });
    }

    public onBlurred(args: BlurEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'blur', suffix: ' event called' });
    }

    public onChange(args: ChangeEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'change', suffix: ' event called' });
    }

    public onBeforeCommandExecute(args: BeforeCommandExecuteEventArgs): void {
        this.pushLog({ prefix: '', bold: args.command, suffix: ' command is about to execute' });
    }

    public onCommandExecuted(args: CommandExecutedEventArgs): void {
        this.pushLog({ prefix: '', bold: args.command, suffix: ` command is executed with status ${args.status}` });
    }

    public onBeforeKeyAction(args: BeforeKeyActionEventArgs): void {
        this.pushLog({ prefix: '', bold: args.key, suffix: ' key action is about to run' });
    }

    public onItemClick(args: ToolbarItemClickedEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'toolbar click', suffix: ` event called (itemId: ${args.item.id})` });
    }

    public onBeforeDialogOpen(args: BeforeDialogOpenEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'beforeDialogOpen', suffix: ' event called' });
    }

    public onBeforeDialogClose(args: BeforeDialogCloseEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'beforeDialogClose', suffix: ' event called' });
    }

    public onBeforeFileUpload(args: BeforeFileUploadEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'beforeFileUpload', suffix: ' event called' });
    }

    public onBeforeFileDrop(args: BeforeFileDropEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'beforeFileDrop', suffix: ' event called' });
    }

    public onFileSelected(args: FileSelectedEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'fileSelected', suffix: ' event called' });
    }

    public onFileUploading(args: FileUploadingEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'fileUploading', suffix: ' event called' });
    }

    public onFileUploadSuccess(args: FileUploadSuccessEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'fileUploadSuccess', suffix: ' event called' });
    }

    public onFileUploadFailed(args: FileUploadFailedEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'fileUploadFailed', suffix: ' event called' });
    }

    public onFileRemoving(args: FileRemovingEventArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'fileRemoving', suffix: ' event called' });
    }

    public onSlashCommandItemSelect(args: SlashCommandItemSelectArgs): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'slashCommandItemSelect', suffix: ' event called' });
    }

    public onResizeStart(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'resizeStart', suffix: ' event called' });
    }

    public onResizing(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'resizing', suffix: ' event called' });
    }

    public onResizeStop(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'resizeStop', suffix: ' event called' });
    }

    public onBeforePasteCleanup(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'beforePasteCleanup', suffix: ' event called' });
    }

    public onAfterPasteCleanup(): void {
        this.pushLog({ prefix: 'Rich Text Editor UI ', bold: 'afterPasteCleanup', suffix: ' event called' });
    }

    public onClear(): void {
        this.eventLog = [];
    }
    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [standardExtension];
}
