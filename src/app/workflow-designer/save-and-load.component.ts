import { Component, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowDefinition, WorkflowError, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxComponent, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { saveLoadWorkflow } from './data-source';

function downloadWorkflow(json: string): void {
    const link: HTMLAnchorElement = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    link.download = 'newsletter-signup.json';
    link.click();
    URL.revokeObjectURL(link.href);
}

/**
 * Save and Load workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'save-and-load.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule, ButtonModule, TextBoxModule]
})
export class SaveAndLoadComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    @ViewChild('workflowText') public workflowText: TextBoxComponent;
    @ViewChild('fileInput') public fileInput: ElementRef<HTMLInputElement>;
    public toolbarSettings: Object = { items: ['Undo', 'Redo', 'Layout', 'Run', 'ReadOnly'] };
    public status: { text: string; kind: 'ok' | 'dirty' | 'error' } = { text: '', kind: 'ok' };
    private saved: string = '';
    private loading: boolean = false;

    public onCreated(): void {
        this.workflow.loadWorkflow(saveLoadWorkflow()).then(() => {
            this.saved = this.workflow.saveWorkflow();
            this.setJson(this.saved);
            this.status = { text: 'All changes are saved.', kind: 'ok' };
        });
    }

    public load(source: File | string | WorkflowDefinition, label: string): void {
        this.loading = true;
        this.workflow.loadWorkflow(source).then(() => {
            this.setJson(this.workflow.saveWorkflow());
            this.status = { text: label + ' All changes are saved.', kind: 'ok' };
        }).catch((error: WorkflowError) => {
            this.status = { text: 'The workflow could not be loaded (' + error.code + '): ' + error.message, kind: 'error' };
        }).then(() => { this.loading = false; });
    }

    public onChanged(): void {
        if (!this.loading) {
            this.status = { text: 'Unsaved changes.', kind: 'dirty' };
        }
    }

    public save(): void {
        this.saved = this.workflow.saveWorkflow();
        this.setJson(this.saved);
        this.status = { text: 'Saved at ' + new Date().toLocaleTimeString() + '.', kind: 'ok' };
    }

    public revert(): void {
        this.load(this.saved, 'Reverted to the last saved version.');
    }

    public loadJson(): void {
        this.load(String(this.workflowText.value || ''), 'Workflow loaded from JSON.');
    }

    public download(): void {
        downloadWorkflow(this.workflow.saveWorkflow());
    }

    public openFile(): void {
        this.fileInput.nativeElement.click();
    }

    public fileChanged(): void {
        const input: HTMLInputElement = this.fileInput.nativeElement;
        if (input.files && input.files[0]) {
            this.load(input.files[0], 'Opened ' + input.files[0].name + '.');
            input.value = '';
        }
    }

    public onNotifyRequested(args: WorkflowNotificationRequestedEventArgs): void {
        // Delivery is simulated: the step completes with what it would have sent.
        const notification: Partial<WorkflowNotification> = args.notification || {};
        args.complete({
            status: 'processed', simulated: true, channel: notification.channel || 'Email',
            recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
            message: notification.message || '', completedAtUtc: new Date().toISOString()
        });
    }


    private setJson(json: string): void {
        this.workflowText.value = json;
        this.workflowText.dataBind();
    }
}
