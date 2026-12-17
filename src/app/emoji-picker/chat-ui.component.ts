import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatUIComponent, ChatUIModule, MessageModel, UserModel, MessageToolbarItemClickedEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { EmojiPickerComponent, EmojiPickerModule, EmojiSelectEventArgs } from '@syncfusion/ej2-angular-emoji-picker';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';

interface ReactionView { emoji: string; count: number; mine: boolean; }

@Component({
    selector: 'control-content',
    templateUrl: 'chat-ui.component.html',
    styleUrls: ['chat-ui.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [CommonModule, ChatUIModule, EmojiPickerModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class ChatUiComponent implements AfterViewInit, OnDestroy {
    @ViewChild('chatUI') public chatUI: ChatUIComponent;
    @ViewChild('composerInput') public composerInput: ElementRef<HTMLTextAreaElement>;
    @ViewChild('reactionPicker') public reactionPicker: EmojiPickerComponent;
    @ViewChild('reactionAnchor') public reactionAnchor: ElementRef<HTMLDivElement>;

    public currentUser: UserModel = { id: 'user1', user: 'You' };
    // Avatars are served from src/styles (see angular.json assets), so they resolve as styles/images/... under the hash router.
    public charlie: UserModel = { id: 'user2', user: 'Charlie', avatarUrl: 'styles/images/emoji-picker/4.png' };
    public michale: UserModel = { id: 'user3', user: 'Michale Suyama', avatarUrl: 'styles/images/emoji-picker/5.png' };
    public messages: MessageModel[] = [
        { id: 'message-1', author: this.charlie, text: "Great idea! Let's discuss it in the next meeting.", timeStamp: new Date(2026, 9, 26, 12, 30) },
        { id: 'message-2', author: this.currentUser, text: 'Sounds good! This community is so inspiring.', timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-3', author: this.michale, text: "Agreed! Excited to see everyone's ideas.", timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-4', author: this.charlie, text: 'I am looking forward to the design challenge.', timeStamp: new Date(2026, 10, 28, 13, 55) }
    ];
    public messageToolbarSettings: { items: object[]; itemClicked: (args: MessageToolbarItemClickedEventArgs) => void } = {
        items: [
            { type: 'Button', iconCss: 'chat-reaction-icon', cssClass: 'chat-reaction-toolbar-item' },
            { type: 'Button', iconCss: 'e-icons e-chat-copy' },
            { type: 'Button', iconCss: 'e-icons e-chat-reply' },
            { type: 'Button', iconCss: 'e-icons e-chat-pin' },
            { type: 'Button', iconCss: 'e-icons e-chat-trash' }
        ],
        itemClicked: (args: MessageToolbarItemClickedEventArgs): void => this.onToolbarItemClicked(args)
    };

    // Reactions per message. Arrays keep their identity so the template bindings are stable between checks.
    private reactions: { [messageId: string]: ReactionView[] } = {
        'message-1': [{ emoji: '👍', count: 2, mine: false }, { emoji: '🎉', count: 1, mine: false }],
        'message-2': [],
        'message-3': [{ emoji: '❤️', count: 1, mine: true }],
        'message-4': []
    };
    private nextMessageId: number = 5;
    private inputStart: number = 0;
    private inputEnd: number = 0;
    private activeMessageId: string = '';

    public ngAfterViewInit(): void {
        // The reaction picker is shown with viewport coordinates, so it lives directly under document.body.
        document.body.appendChild(this.reactionAnchor.nativeElement);
    }

    public ngOnDestroy(): void {
        this.reactionAnchor.nativeElement.remove();
    }

    public isOwn(message: MessageModel): boolean {
        return message.author.id === this.currentUser.id;
    }

    public formatTime(timeStamp: Date | string): string {
        const date: Date = timeStamp instanceof Date ? timeStamp : new Date(timeStamp);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }

    public reactionsFor(messageId: string): ReactionView[] {
        return this.reactions[messageId] || (this.reactions[messageId] = []);
    }

    public reactionLabel(reaction: ReactionView): string {
        return reaction.emoji + ', ' + reaction.count + ' reactions' + (reaction.mine ? ', you reacted' : '');
    }

    public trackByEmoji(index: number, reaction: ReactionView): string {
        return reaction.emoji;
    }

    // Composer: remember the caret so emojis can be inserted at it after focus moves to the picker.
    public saveSelection(): void {
        const input: HTMLTextAreaElement = this.composerInput.nativeElement;
        this.inputStart = input.selectionStart;
        this.inputEnd = input.selectionEnd;
    }

    public onComposerSelect(args: EmojiSelectEventArgs): void {
        this.insertAtCaret(args.item.value);
        this.composerInput.nativeElement.focus();
    }

    public focusComposer(): void {
        this.composerInput.nativeElement.focus();
    }

    public onComposerKeydown(event: KeyboardEvent): void {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }

    public sendMessage(): void {
        const input: HTMLTextAreaElement = this.composerInput.nativeElement;
        const text: string = input.value.trim();
        if (!text) {
            input.focus();
            return;
        }
        const messageId: string = 'message-' + this.nextMessageId++;
        this.reactions[messageId] = [];
        this.chatUI.addMessage({ id: messageId, author: this.currentUser, text: text, timeStamp: new Date() });
        input.value = '';
        this.inputStart = this.inputEnd = 0;
        input.focus();
    }

    private insertAtCaret(value: string): void {
        const input: HTMLTextAreaElement = this.composerInput.nativeElement;
        input.setRangeText(value, this.inputStart, this.inputEnd, 'end');
        this.saveSelection();
    }

    // Reactions: the message toolbar's reaction button opens the shared reaction picker.
    private onToolbarItemClicked(args: MessageToolbarItemClickedEventArgs): void {
        const eventArgs: MessageToolbarItemClickedEventArgs & { cancel?: boolean; event?: Event } = args;
        if (eventArgs.item?.cssClass !== 'chat-reaction-toolbar-item' || !eventArgs.message) {
            return;
        }
        this.activeMessageId = String(eventArgs.message.id);
        eventArgs.cancel = true;
        this.openReactionPicker(eventArgs.event);
    }

    public onReactionSelect(args: EmojiSelectEventArgs): void {
        if (this.activeMessageId) {
            this.addReaction(this.activeMessageId, args.item.value);
        }
        this.reactionPicker.hide();
        this.activeMessageId = '';
    }

    public toggleReaction(messageId: string, reaction: ReactionView): void {
        const list: ReactionView[] = this.reactionsFor(messageId);
        if (reaction.mine) {
            reaction.mine = false;
            reaction.count--;
        } else {
            reaction.mine = true;
            reaction.count++;
        }
        if (reaction.count <= 0) {
            list.splice(list.indexOf(reaction), 1);
        }
    }

    private openReactionPicker(event?: Event): void {
        const target: HTMLElement = event?.target as HTMLElement;
        const toolbarButton: HTMLElement = target?.closest('.e-toolbar-item, .e-btn') as HTMLElement;
        const rect: DOMRect = toolbarButton?.getBoundingClientRect() || this.chatUI.element.getBoundingClientRect();
        const anchor: HTMLDivElement = this.reactionAnchor.nativeElement;
        anchor.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 270)) + 'px';
        anchor.style.top = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 100)) + 'px';
        this.reactionPicker.show();
    }

    private addReaction(messageId: string, emoji: string): void {
        const list: ReactionView[] = this.reactionsFor(messageId);
        let reaction: ReactionView = list.find((item: ReactionView) => item.emoji === emoji);
        if (!reaction) {
            reaction = { emoji: emoji, count: 0, mine: false };
            list.push(reaction);
        }
        if (reaction.mine) {
            return;
        }
        reaction.count++;
        reaction.mine = true;
    }
}
