import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { Shortcut, KEYBOARD_SHORTCUTS, accessibilityWorkflow } from './data-source';

/** Returns the id of the shortcut a key press triggers, or an empty string. */
function matchShortcut(event: KeyboardEvent): string {
    const ctrl: boolean = event.ctrlKey || event.metaKey;
    const key: string = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (ctrl && !event.altKey) {
        if (key === 'Enter') { return 'execute'; }
        if (key === 'z') { return event.shiftKey ? 'redo' : 'undo'; }
        if (key === 'y') { return 'redo'; }
        if (key === 'l') { return 'lock'; }
        if (key === 'Backspace' || key === 'Delete') { return 'clear'; }
        if (key === '+' || key === '=') { return 'zoomin'; }
        if (key === '-' || key === '_') { return 'zoomout'; }
        if (key === '0') { return 'reset'; }
        if (key === '1') { return 'fit'; }
        if (key === 's') { return 'export'; }
        if (key === 'o') { return 'import'; }
        return '';
    }
    if (event.altKey && !ctrl) {
        if (key === 'n') { return 'next'; }
        if (/^Arrow(Left|Right|Up|Down)$/.test(key)) { return 'move'; }
        return '';
    }
    if (event.shiftKey) {
        if (key === 's') { return 'note'; }
        if (key === 'a') { return 'arrange'; }
        return '';
    }
    switch (key) {
        case 'Delete': return 'delete';
        case 'Enter': return 'open';
        case 's': return 'select';
        case 'p': return 'pan';
        default: return '';
    }
}

/**
 * Keyboard Accessibility workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'keyboard-accessibility.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule]
})
export class KeyboardAccessibilityComponent implements AfterViewInit, OnDestroy {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;
    @ViewChild('designerHost') public designerHost: ElementRef<HTMLElement>;
    public groups: { name: string; items: Shortcut[] }[] = ['Execution', 'Editing', 'Navigation', 'View', 'File'].map((group: string) => ({
        name: group, items: KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.group === group)
    }));
    public active: string = '';
    public last: string = '';
    private timer: number = 0;
    // Listen in the capture phase so the shortcut is seen before the designer handles the key.
    private keyListener: (keyboardEvent: KeyboardEvent) => void = (keyboardEvent: KeyboardEvent): void => this.onKey(keyboardEvent);

    public ngAfterViewInit(): void {
        this.designerHost.nativeElement.addEventListener('keydown', this.keyListener, true);
    }

    public ngOnDestroy(): void {
        this.designerHost.nativeElement.removeEventListener('keydown', this.keyListener, true);
        window.clearTimeout(this.timer);
    }

    public onCreated(): void {
        this.workflow.loadWorkflow(accessibilityWorkflow());
    }

    public onKey(keyboardEvent: KeyboardEvent): void {
        const target: HTMLElement = keyboardEvent.target as HTMLElement;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.closest('.e-dialog')) {
            return;
        }
        const shortcutId: string = matchShortcut(keyboardEvent);
        if (!shortcutId) {
            return;
        }
        const shortcut: Shortcut = KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.id === shortcutId)[0];
        this.active = shortcutId;
        this.last = shortcut.keys[0].join(' + ') + ': ' + shortcut.action;
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => { this.active = ''; }, 1500);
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

}
