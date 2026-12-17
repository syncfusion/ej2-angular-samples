import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BasicEditingComponent } from './basic-editing.component';
import { ToolbarComponent } from './toolbar.component';
import { PropertiesComponent } from './properties.component';
import { MethodsComponent } from './methods.component';
import { EventsComponent } from './events.component';
import { FullFeaturedEditingComponent } from './full-featured-editing.component';
import { InlineEditingComponent } from './inline-editing.component';
import { SlashCommandsComponent } from './slash-commands.component';
import { EmailComposerComponent } from './email-composer.component';
import { ForumPostEditorComponent } from './forum-post-editor.component';
import { HtmlPreviewComponent } from './html-preview.component';
import { EditorInDialogComponent } from './editor-in-dialog.component';
import { ChatUiComponent } from './chat-ui.component';
import { TabComponent } from './tab.component';
import { InsertSpecialCharactersComponent } from './insert-special-characters.component';
import { ReactiveFormComponent } from './reactive-form.component';
import { TemplateDrivenComponent } from './template-driven.component';
import { SignalFormComponent } from './signal-form.component';
import { PasteCleanupComponent } from './paste-cleanup.component';
import { FormatPainterComponent } from './format-painter.component';
import { ResizableEditorComponent } from './resizable-editor.component';
import { CommentsComponent } from './comments.component';
import { MentionComponent } from './mention.component';
import { TrackChangesComponent } from './track-changes.component';
import { VersionHistoryComponent } from './version-history.component';
import { WordImportExportComponent } from './word-import-export.component';
import { HtmlImportExportComponent } from './html-import-export.component';
import { MarkdownImportExportComponent } from './markdown-import-export.component';
import { PdfExportComponent } from './pdf-export.component';
import { InsertMediaComponent } from './insert-media.component';
import { CustomExtensionComponent } from './custom-extension.component';
import { FindReplaceComponent } from './find-replace.component';
import { MarkdownEditorComponent } from './markdown-editor.component';
import { AIAssistantComponent } from './ai-assistant.component';

export const rteUIAppRoutes: Object[] = [
    { path: ':theme/rich-text-editor-ui/basic-editing', component: BasicEditingComponent, name: 'Basic Editing', description: 'This sample demonstrates the basic rendering of the Rich Text Editor UI component with a focused toolbar set and a pre-populated weekly update document.', order: '01', category: ' Editor' },
    { path: ':theme/rich-text-editor-ui/full-featured-editing', 'type': 'update', component: FullFeaturedEditingComponent, name: 'Full Featured Editing', description: 'This sample demonstrates the full-featured Rich Text Editor UI with the standard extension set, the everyday toolbar, slash command support, and a pre-populated document.', order: '01', category: ' Editor' },
    { path: ':theme/rich-text-editor-ui/inline-editing', 'type': 'update', component: InlineEditingComponent, name: 'Inline Editing', description: 'This sample demonstrates the inline editing mode of the Rich Text Editor UI component. The top toolbar is hidden, and formatting tools are available through a quick toolbar on text selection.', order: '01', category: ' Editor' },
    { path: ':theme/rich-text-editor-ui/markdown-editor', 'type': 'new', component: MarkdownEditorComponent, name: 'Markdown Editor', description: 'This sample demonstrates live Markdown preview with import and export support.', order: '01', category: ' Editor' },
    { path: ':theme/rich-text-editor-ui/ai-assistant', 'type': 'new', component: AIAssistantComponent, name: 'AI Assistant', description: 'This sample shows how to add an AI Assistant to the Rich Text Editor UI with AI chat, AI commands, document and selection context, and Insert or Replace of responses, using your own AI backend.', order: '02', category: 'AI & Productivity' },
    { path: ':theme/rich-text-editor-ui/find-replace', 'type': 'new', component: FindReplaceComponent, name: 'Find and Replace', description: 'This sample demonstrates finding and replacing text using Match Case, Match Whole Word, and Find in Selection.', order: '03', category: 'Editing & Productivity' },
    { path: ':theme/rich-text-editor-ui/slash-commands', 'type': 'update', component: SlashCommandsComponent, name: 'Slash Commands', description: 'This sample demonstrates the slash command feature of the Rich Text Editor UI, which allows users to apply formatting and execute custom commands by typing the "/" character.', order: '03', category: 'Editing & Productivity' },
    { path: ':theme/rich-text-editor-ui/paste-cleanup', 'type': 'new', component: PasteCleanupComponent, name: 'Paste Cleanup', description: 'This sample demonstrates how to clean up HTML when pasting content from Microsoft Word, Visual Studio Code, or a web page in the Rich Text Editor UI component.', order: '03', category: 'Editing & Productivity' },
    { path: ':theme/rich-text-editor-ui/format-painter', 'type': 'new', component: FormatPainterComponent, name: 'Format Painter', description: 'This sample demonstrates how to copy formatting from a selection and apply it to other text with the Format Painter in the Rich Text Editor UI component, filtered by include and exclude settings for marks, blocks, and attributes.', order: '03', category: 'Editing & Productivity' },
    { path: ':theme/rich-text-editor-ui/comments', 'type': 'new', component: CommentsComponent, name: 'Comments & Review', description: 'This sample demonstrates how to add collaborative comments to selected content in the Rich Text Editor UI component.', order: '04', category: 'Collaboration & Review' },
    { path: ':theme/rich-text-editor-ui/mention', 'type': 'new', component: MentionComponent, name: 'Mention', description: 'This sample demonstrates how to mention users in the Rich Text Editor UI component. Type @ in the editor and select a user from the suggestion list, which shows each user with an avatar.', order: '04', category: 'Collaboration & Review' },
    { path: ':theme/rich-text-editor-ui/track-changes', 'type': 'new', component: TrackChangesComponent, name: 'Track Changes', description: 'This sample demonstrates how to review tracked changes in the Rich Text Editor UI component. The editor opens with pending insertions, deletions, replacements, formatting, alignment and block changes by three authors.', order: '04', category: 'Collaboration & Review' },
    { path: ':theme/rich-text-editor-ui/version-history', 'type': 'new', component: VersionHistoryComponent, name: 'Version History', description: 'This demo shows how to save and restore versions of a document in the Modern Rich Text Editor. Open the History panel from the VersionHistory toolbar item and select a user to record who saves each version.', order: '04', category: 'Collaboration & Review' },
    { path: ':theme/rich-text-editor-ui/word-import-export', 'type': 'new', component: WordImportExportComponent, name: 'Word Import & Export', description: 'This sample demonstrates how to import Word documents into the Rich Text Editor UI component and export its content as a Word document.', order: '05', category: 'Import & Export' },
    { path: ':theme/rich-text-editor-ui/html-import-export', 'type': 'new', component: HtmlImportExportComponent, name: 'HTML Import & Export', description: 'This sample demonstrates how to import HTML files into the Rich Text Editor UI component and export its content as an HTML file.', order: '05', category: 'Import & Export' },
    { path: ':theme/rich-text-editor-ui/markdown-import-export', 'type': 'new', component: MarkdownImportExportComponent, name: 'Markdown Import & Export', description: 'This sample demonstrates how to import Markdown files into the Rich Text Editor UI component and export its content as a Markdown file.', order: '05', category: 'Import & Export' },
    { path: ':theme/rich-text-editor-ui/pdf-export', 'type': 'new', component: PdfExportComponent, name: 'PDF Export', description: 'This sample demonstrates how to export Rich Text Editor UI content as a PDF document.', order: '05', category: 'Import & Export' },
    { path: ':theme/rich-text-editor-ui/insert-media', 'type': 'new', component: InsertMediaComponent, name: 'Insert Media', description: 'This sample demonstrates how to insert video and audio into the Rich Text Editor UI and customize them using the quick toolbar.', order: '06', category: 'Content Insertion' },
    { path: ':theme/rich-text-editor-ui/insert-special-characters', 'type': 'new', component: InsertSpecialCharactersComponent, name: 'Insert Special Characters', description: 'This sample demonstrates how to add a custom command to the Rich Text Editor UI toolbar that opens a special character picker and inserts the selected character at the caret position through the public insertContent command.', order: '06', category: 'Content Insertion' },
    { path: ':theme/rich-text-editor-ui/toolbar', component: ToolbarComponent, name: 'Toolbar', description: 'This sample demonstrates the different toolbar configurations of the Rich Text Editor UI component. Use the dropdown controls to change the toolbar type, position, and floating behavior dynamically.', order: '07', category: 'UI Customization & Layout' },
    { path: ':theme/rich-text-editor-ui/resizable-editor', 'type': 'new', component: ResizableEditorComponent, name: 'Resizable Editor', description: 'This sample demonstrates the resize feature of the Rich Text Editor UI component, which lets users resize the editor by dragging the handle at the bottom corner.', order: '07', category: 'UI Customization & Layout' },
    { path: ':theme/rich-text-editor-ui/properties', 'type': 'update', component: PropertiesComponent, name: 'Properties', description: 'This sample demonstrates the properties of the Rich Text Editor UI component.', order: '08', category: 'API Reference' },
    { path: ':theme/rich-text-editor-ui/methods', 'type': 'update', component: MethodsComponent, name: 'Methods', description: 'This sample demonstrates the public methods exposed by the Rich Text Editor UI component. Use the property panel on the right to invoke each method and observe the resulting behavior.', order: '08', category: 'API Reference' },
    { path: ':theme/rich-text-editor-ui/events', 'type': 'update', component: EventsComponent, name: 'Events', description: 'This sample demonstrates the events that trigger on every action of the Rich Text Editor. The event details are showcased in the event trace panel.', order: '08', category: 'API Reference' },
    { path: ':theme/rich-text-editor-ui/email-composer', component: EmailComposerComponent, name: 'Email Composer', description: 'This sample demonstrates an email composer experience built with the Rich Text Editor UI. Recipients are picked using the MultiSelect component, a Subject field captures the email subject, and the editor provides a rich text area for composing the message with Slash Command support.', order: '08', category: 'Use Cases' },
    { path: ':theme/rich-text-editor-ui/forum-post-editor', component: ForumPostEditorComponent, name: 'Forum Post Editor', description: 'This sample demonstrates a forum discussion interface built with the Rich Text Editor UI and ListView. Users can compose formatted comments, post them, and manage existing comments using copy and delete actions.', order: '08', category: 'Use Cases' },
    { path: ':theme/rich-text-editor-ui/html-preview', component: HtmlPreviewComponent, name: 'HTML Preview', description: 'This sample demonstrates the HTML preview functionality of the Rich Text Editor UI. The editor is paired with a Splitter and a CodeMirror instance to show a live, two-way preview of the underlying HTML source.', order: '08', category: 'Use Cases' },
    { path: ':theme/rich-text-editor-ui/custom-extension', 'type': 'new', component: CustomExtensionComponent, name: 'Custom Extensions', description: 'This sample inserts a Syncfusion Chart from a custom toolbar button through a custom extension that defines a block node with its own schema, HTML mapping, and node view.', order: '08', category: 'Use Cases' },
    { path: ':theme/rich-text-editor-ui/reactive-form', 'type': 'new', component: ReactiveFormComponent, name: 'Reactive Form', description: 'This sample demonstrates the reactive form support of the Rich Text Editor UI. The editor participates in the parent Angular form through the formControlName directive, so its value and validation state are tracked by the FormGroup.', order: '09', category: 'Forms' },
    { path: ':theme/rich-text-editor-ui/template-driven', 'type': 'new', component: TemplateDrivenComponent, name: 'Template Driven Form', description: 'This sample demonstrates the template-driven form support of the Rich Text Editor UI. The editor is registered with NgForm through [(ngModel)] two-way binding, so its value is part of the surrounding form just like a native input.', order: '09', category: 'Forms' },
    { path: ':theme/rich-text-editor-ui/signal-form', 'type': 'new', component: SignalFormComponent, name: 'Signal Form', description: 'This sample demonstrates the Angular signal forms integration with the Rich Text Editor UI. The editor value is bound to a signal-based model through the form() helper from @angular/forms/signals, with validation rules defined in a schema function.', order: '09', category: 'Forms' },
    { path: ':theme/rich-text-editor-ui/editor-in-dialog', component: EditorInDialogComponent, name: 'Editor in Dialog', description: 'This sample demonstrates how to render the Rich Text Editor UI component inside a Dialog component for composing messages or content.', order: '10', category: 'Integration' },
    { path: ':theme/rich-text-editor-ui/chat-ui', component: ChatUiComponent, name: 'Chat UI', description: 'This sample demonstrates a chat interface built with the Chat UI component and the Rich Text Editor UI as the message composer.', order: '10', category: 'Integration' },
    { path: ':theme/rich-text-editor-ui/tab', component: TabComponent, name: 'Tab', description: 'This sample demonstrates how to embed the Rich Text Editor UI inside a Tab component.', order: '10', category: 'Integration' },
];

export const RTEUISampleModule: ModuleWithProviders<any> = RouterModule.forChild(rteUIAppRoutes);
