import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DefaultFormBuilderController } from './default.component';
import { AiAssistantFormBuilderController } from './ai-assistant.component';
import { InlineEditingFormBuilderController } from './inline-editing.component';

export const formBuilderAppRoutes: Object[] = [
    { path: ':theme/form-builder/default', component: DefaultFormBuilderController, name: 'Default Functionalities', category: 'Forms', description: 'This example demonstrates the basic form builder component for visually designing forms', ftName: 'form-builder', type: 'update',
    sourceFiles: [
            { displayName: 'default.component.ts', path: './src/app/form-builder/default.component.ts' },
            { displayName: 'default.html', path: './src/app/form-builder/default.html' }
        ]
    },
    { path: ':theme/form-builder/ai-assistant', component: AiAssistantFormBuilderController, name: 'AI Assistant', category: 'Forms', description: 'This example demonstrates the AI Assistant functionality in the Form Builder component.', ftName: 'form-builder', type: 'new',
    sourceFiles: [
            { displayName: 'ai-assistant.component.ts', path: './src/app/form-builder/ai-assistant.component.ts' },
            { displayName: 'prompt.ts', path: './src/app/form-builder/prompt.ts' },
            { displayName: 'ai-assistant.html', path: './src/app/form-builder/ai-assistant.html' }
        ]
    },
    { path: ':theme/form-builder/inline-editing', component: InlineEditingFormBuilderController, name: 'Inline Editing', category: 'Forms', description: 'This example demonstrates the inline editing functionality in the Form Builder component.', ftName: 'form-builder', type: 'new',
    sourceFiles: [
            { displayName: 'inline-editing.component.ts', path: './src/app/form-builder/inline-editing.component.ts' },
            { displayName: 'inline-editing.html', path: './src/app/form-builder/inline-editing.html' }
        ]
    }
];

export const FormBuilderSampleModule: ModuleWithProviders<any> = RouterModule.forChild(formBuilderAppRoutes);
