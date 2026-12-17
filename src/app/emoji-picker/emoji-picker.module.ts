import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { OverviewComponent } from './overview.component';
import { ApiComponent } from './api.component';
import { ChatUiComponent } from './chat-ui.component';

export const emojipickerAppRoutes: Object[] = [
    {
        path: ':theme/emoji-picker/overview', component: OverviewComponent, name: 'Overview', order: '01', category: 'Emoji Picker',
        description: 'Explore the Syncfusion Angular Emoji Picker with built-in categories, search, recent emoji, and selected emoji details.',
        sourceFiles: [
            { displayName: 'overview.component.ts', path: 'src/app/emoji-picker/overview.component.ts' },
            { displayName: 'overview.component.html', path: 'src/app/emoji-picker/overview.component.html' },
            { displayName: 'overview.component.css', path: 'src/app/emoji-picker/overview.component.css' }
        ]
    },
    {
        path: ':theme/emoji-picker/chat-ui', component: ChatUiComponent, name: 'Chat UI', order: '01', category: 'Emoji Picker',
        description: 'Integrate the Emoji Picker with Chat UI to insert emojis into the message composer and add reactions to individual messages.',
        sourceFiles: [
            { displayName: 'chat-ui.component.ts', path: 'src/app/emoji-picker/chat-ui.component.ts' },
            { displayName: 'chat-ui.component.html', path: 'src/app/emoji-picker/chat-ui.component.html' },
            { displayName: 'chat-ui.component.css', path: 'src/app/emoji-picker/chat-ui.component.css' }
        ]
    },
    {
        path: ':theme/emoji-picker/api', component: ApiComponent, name: 'API', order: '01', category: 'Emoji Picker',
        description: 'Explore Emoji Picker properties, methods, events, custom item sets, and German and Arabic localization in a live API playground.',
        sourceFiles: [
            { displayName: 'api.component.ts', path: 'src/app/emoji-picker/api.component.ts' },
            { displayName: 'api.component.html', path: 'src/app/emoji-picker/api.component.html' },
            { displayName: 'api.component.css', path: 'src/app/emoji-picker/api.component.css' }
        ]
    }
];

export const EmojiPickerSampleModule: ModuleWithProviders<any> = RouterModule.forChild(emojipickerAppRoutes);
