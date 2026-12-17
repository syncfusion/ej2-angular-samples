import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCanvasToolbarItem, WorkflowStep, WorkflowStickyNote, WorkflowToolbarItem } from '@syncfusion/ej2-workflow-designer';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { NOTE_COLORS, TOOLBAR_ITEMS, CANVAS_ITEMS, toolbarWorkflow } from './data-source';

/** Returns `list` with `item` added (kept in the order of `all`) or removed. */
function toggleItem(selectedItems: string[], allItems: string[], item: string, checked: boolean): string[] {
    return checked ? allItems.filter((candidate: string) => selectedItems.indexOf(candidate) !== -1 || candidate === item) : selectedItems.filter((selectedItem: string) => selectedItem !== item);
}

/** Toolbar item names as readable labels, for example "ResetZoom" becomes "Reset Zoom". */
function itemLabel(item: string): string {
    return item.replace(/([a-z])([A-Z])/g, '$1 $2');
}

/**
 * Toolbar and Panels workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'toolbar-and-panels.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule, ButtonModule, CheckBoxModule]
})
export class ToolbarAndPanelsComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    public toolbarItems: { value: string; label: string }[] = TOOLBAR_ITEMS.map((item: string) => ({ value: item, label: itemLabel(item) }));
    public canvasItems: { value: string; label: string }[] = CANVAS_ITEMS.map((item: string) => ({ value: item, label: itemLabel(item) }));
    private noteNumber: number = 0;
    private toolbarSelected: string[] = TOOLBAR_ITEMS.slice();
    private canvasSelected: string[] = CANVAS_ITEMS.slice();

    public onNotifyRequested(args: WorkflowNotificationRequestedEventArgs): void {
        // Delivery is simulated: the step completes with what it would have sent.
        const notification: Partial<WorkflowNotification> = args.notification || {};
        args.complete({
            status: 'processed', simulated: true, channel: notification.channel || 'Email',
            recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
            message: notification.message || '', completedAtUtc: new Date().toISOString()
        });
    }

    public onCreated(): void {
        this.workflow.loadWorkflow(toolbarWorkflow());
    }

    public toggleToolbar(changeArgs: { checked: boolean }): void {
        this.workflow.toolbarSettings.visible = changeArgs.checked;
        this.workflow.dataBind();
    }

    public toolbarItem(item: string, changeArgs: { checked: boolean }): void {
        this.toolbarSelected = toggleItem(this.toolbarSelected, TOOLBAR_ITEMS, item, changeArgs.checked);
        this.workflow.toolbarSettings.items = this.toolbarSelected as WorkflowToolbarItem[];
        this.workflow.dataBind();
    }

    public canvasItem(item: string, changeArgs: { checked: boolean }): void {
        this.canvasSelected = toggleItem(this.canvasSelected, CANVAS_ITEMS, item, changeArgs.checked);
        this.workflow.canvasToolbarSettings.items = this.canvasSelected as WorkflowCanvasToolbarItem[];
        this.workflow.dataBind();
    }

    public toggleCollection(changeArgs: { checked: boolean }): void {
        this.workflow.stepPaletteSettings.visible = changeArgs.checked;
        this.workflow.dataBind();
    }

    public addNote(): void {
        const index: number = this.noteNumber++;
        const note: WorkflowStickyNote = {
            id: 'CodeNote' + index, content: '## Added from code\nCreated with `addWorkflowItem`.',
            position: { x: 140 + (index % 3) * 20, y: 140 + (index % 3) * 20 }, size: { width: 360, height: 160 },
            style: { fill: NOTE_COLORS.amber }
        };
        this.workflow.addWorkflowItem(note);
    }

    public removeEnd(): void {
        // Look the End step up in the live workflow instead of assuming an id.
        const end: WorkflowStep | undefined = this.workflow.getWorkflow().workflowSteps.find((step: WorkflowStep) => step.stepType === 'End');
        if (end && end.id) {
            this.workflow.removeWorkflowItem(end.id);
        }
    }


}
