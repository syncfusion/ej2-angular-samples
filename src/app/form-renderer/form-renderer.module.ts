import { ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DefaultformRendererController } from './default.component';
import { CustomComponentsFormRendererController } from './custom-components.component';
import { MultiPageWizardFormRendererController } from './multi-page-wizard.component';

export const formRendererAppRoutes: Object[] = [
    {
        path: ':theme/form-renderer/default', component: DefaultformRendererController, name: 'Default Functionalities', category: 'Forms', description: 'This example demonstrates the basic form renderer component that renders schema driven form', ftName: 'form-renderer',
        sourceFiles: [
            { displayName: 'default.component.ts', path: './src/app/form-renderer/default.component.ts' },
            { displayName: 'default.html', path: './src/app/form-renderer/default.html' },
            { displayName: 'datasource.ts', path: './src/app/form-renderer/datasource.ts' }
        ]
    },
    {
        path: ':theme/form-renderer/custom-components',
        component: CustomComponentsFormRendererController,
        name: 'Custom Components',
        category: 'Forms',
        description: 'This example demonstrates how to render custom components for individual form fields in the Form Renderer control',
        ftName: 'form-renderer',
        sourceFiles: [
            { displayName: 'custom-components.component.ts', path: './src/app/form-renderer/custom-components.component.ts' },
            { displayName: 'custom-components.html', path: './src/app/form-renderer/custom-components.html' },
            { displayName: 'datasource.ts', path: './src/app/form-renderer/datasource.ts' }
        ]
    },
    {
        path: ':theme/form-renderer/multi-page-wizard',
        component: MultiPageWizardFormRendererController,
        name: 'Multi-Page Wizard',
        category: 'Forms',
        description: 'This example demonstrates a multi-page wizard form with progress tracking in the Form Renderer component',
        ftName: 'form-renderer',
        type: 'new',
        sourceFiles: [
            { displayName: 'multi-page-wizard.component.ts', path: './src/app/form-renderer/multi-page-wizard.component.ts' },
            { displayName: 'multi-page-wizard.html', path: './src/app/form-renderer/multi-page-wizard.html' },
            { displayName: 'datasource.ts', path: './src/app/form-renderer/datasource.ts' }
        ]
    }
];

export const FormRendererSampleModule: ModuleWithProviders<any> = RouterModule.forChild(formRendererAppRoutes);

