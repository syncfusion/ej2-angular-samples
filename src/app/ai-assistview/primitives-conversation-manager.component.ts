import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, Inject, ChangeDetectorRef } from '@angular/core';
import { ConversationManagerPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
    selector: 'control-content',
    templateUrl: 'primitives-conversation-manager.html',
    styleUrls: ['primitives-conversation-manager.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [CommonModule]
})
export class PrimitivesConversationManagerComponent implements AfterViewInit, OnDestroy {
    constructor(@Inject('sourceFiles') private sourceFiles: any, private cdr: ChangeDetectorRef) {
        sourceFiles.files = [
            'primitives-conversation-manager.html',
            'primitives-conversation-manager.component.css'
        ];
    }

    @ViewChild('history', { static: true }) public historyHost: ElementRef<HTMLElement>;

    public title: string = 'No conversation open';
    public lines: string[] | null = null;
    public blocks: any[] = [];

    private manager: any;
    private messages: any = {};
    private store: any[] = [];
    private nextId: number = 8;
    private readonly hour: number = 3600000;
    private readonly day: number = 24 * 3600000;

    public ngAfterViewInit(): void {
        const HOUR: number = this.hour;
        const DAY: number = this.day;
        this.store = [
            { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
            { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
            { id: 'c3', title: 'Debug the login redirect', updatedAt: Date.now() - DAY, running: true },
            { id: 'c4', title: 'Weekly report draft', updatedAt: Date.now() - 3 * DAY },
            { id: 'c5', title: 'Recipe ideas for dinner', updatedAt: Date.now() - 12 * DAY },
            { id: 'c6', title: 'Branch: launch copy', updatedAt: Date.now() - 4 * HOUR, parentId: 'c1' },
            { id: 'c7', title: 'Old budget notes', updatedAt: Date.now() - 40 * DAY, archived: true }
        ];
        this.messages.c1 = ['Draft the launch checklist.', 'Fushimi Inari opens at dawn, so plan the trip around it.'];
        this.messages.c2 = ['# Trip to Japan', '- Visit Fushimi Inari at dawn to avoid the crowds.', '- Book the rail pass before you travel.', '- Plan the Kyoto and Tokyo days around the train times.'];

        this.manager = new ConversationManagerPrimitive({
            conversations: this.store.slice(),
            activeId: 'c2',
            headerTitle: 'Contoso Copilot',
            navItems: [{ id: 'projects', text: 'Projects' }, { id: 'library', text: 'Library', badge: '3' }],
            footerItems: [{ id: 'account', text: 'User 1', description: 'Pro plan', avatarText: 'U1',
                menuItems: [{ id: 'settings', text: 'Settings' }, { id: 'sign-out', text: 'Sign out' }] }],
            select: (args: any) => {
                this.showChat(args.id);
            },
            create: () => {
                const id: string = 'c' + this.nextId++;
                this.store = [{ id: id, title: 'New chat', updatedAt: Date.now() }].concat(this.store);
                this.manager.conversations = this.store.slice();
                this.manager.activeId = id;
                this.showChat(id);
            },
            rename: (args: any) => {
                this.apply([args.id], (item: any) => { item.title = args.title; });
            },
            pin: (args: any) => {
                this.apply(args.ids, (item: any) => { item.pinned = !!args.pinned; });
            },
            archive: (args: any) => {
                this.apply(args.ids, (item: any) => { item.archived = true; });
            },
            restore: (args: any) => {
                if (args.source === 'Undo') {
                    this.store = this.store.concat(args.items);
                    this.manager.conversations = this.store.slice();
                } else {
                    this.apply(args.ids, (item: any) => { item.archived = false; });
                }
            },
            delete: (args: any) => {
                this.store = this.store.filter((item: any) => args.ids.indexOf(item.id) === -1);
                this.manager.conversations = this.store.slice();
            },
            deleteCommit: (args: any) => {
                delete this.messages[args.ids[0]];
            },
            branch: (args: any) => {
                const source: any = this.find(args.ids[0]);
                const id: string = 'c' + this.nextId++;
                this.store = [{ id: id, title: 'Branch: ' + source.title, parentId: source.id, updatedAt: Date.now() }].concat(this.store);
                this.manager.conversations = this.store.slice();
            },
            search: (args: any) => {
                const query: string = args.query.toLowerCase();
                Object.keys(this.messages).forEach((id: string) => {
                    const hit: string = this.messages[id].filter((text: string) => text.toLowerCase().indexOf(query) !== -1)[0];
                    if (hit) {
                        args.results.push({ id: id, snippet: hit });
                    }
                });
            },
            import: (args: any) => {
                const list: any[] = args.json.conversations;
                if (!list || !list.length) {
                    args.error = 'Missing "conversations" array';
                    return;
                }
                this.store = this.store.concat(list.map((entry: any) => {
                    return { id: 'i' + this.nextId++, title: entry.title || 'Imported', updatedAt: Date.now() };
                }));
                this.manager.conversations = this.store.slice();
            },
            export: (args: any) => {
                args.content = args.format === 'Json' ? JSON.stringify({ conversations: args.items.map((item: any) => {
                    return { id: item.id, title: item.title, messages: this.messages[item.id] || [] };
                }) }, null, 2) : this.toMarkdown(args.items);
                args.fileName = args.ids.length === 1 ? args.ids[0] + (args.format === 'Json' ? '.json' : '.md') : '';
            }
        } as any);
        this.manager.appendTo(this.historyHost.nativeElement);
        this.showChat('c2');
    }

    public ngOnDestroy(): void {
        if (this.manager && !this.manager.isDestroyed) { this.manager.destroy(); }
    }

    // The application renders the button that opens the panel in its own header and calls toggle(true).
    public openPanel(): void {
        this.manager.toggle(true);
    }

    private find(id: string): any {
        return this.store.filter((item: any) => item.id === id)[0];
    }

    private apply(ids: string[], change: (item: any) => void): void {
        this.store = this.store.map((item: any) => {
            if (ids.indexOf(item.id) === -1) {
                return item;
            }
            const copy: any = {};
            Object.keys(item).forEach((key: string) => { copy[key] = item[key]; });
            change(copy);
            copy.updatedAt = Date.now();
            return copy;
        });
        this.manager.conversations = this.store.slice();
    }

    private showChat(id: string): void {
        const item: any = this.find(id);
        this.title = item ? item.title : 'No conversation open';
        this.blocks = [];
        if (!item) {
            this.lines = null;
            this.cdr.detectChanges();
            return;
        }
        this.lines = this.messages[id] || ['(no messages yet)'];
        let list: any = null;
        this.lines.forEach((text: string) => {
            if (text.indexOf('- ') === 0) {
                if (!list) {
                    list = { type: 'ul', items: [] };
                    this.blocks.push(list);
                }
                list.items.push(text.substring(2));
                return;
            }
            list = null;
            if (text.indexOf('# ') === 0) {
                this.blocks.push({ type: 'h', text: text.substring(2) });
            } else {
                this.blocks.push({ type: 'p', text: text });
            }
        });
        this.cdr.detectChanges();
    }

    private toMarkdown(items: any[]): string {
        return items.map((item: any) => '# ' + item.title + '\n\n' + (this.messages[item.id] || []).join('\n\n')).join('\n\n---\n\n');
    }
}
