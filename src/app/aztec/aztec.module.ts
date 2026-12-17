/**
 * Aztec Samples
 */
import { NgModule, ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AztecGeneratorModule } from '@syncfusion/ej2-angular-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, ColorPickerModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListAllModule } from '@syncfusion/ej2-angular-dropdowns';

// Aztec Components
import { AztecComponent } from './aztec.component';

export const aztecAppRoutes: Object[] = [
    {
        path: ':theme/aztec/aztec', component: AztecComponent,
        name: 'Aztec', order: '01', category: 'Getting Started', type: 'new',
        description: 'This sample demonstrates how to generate an Aztec barcode, with options to customize the symbol form, number of layers and error correction percentage.',
    },
];

@NgModule({
    imports: [
        AztecGeneratorModule,
        TextBoxModule,
        NumericTextBoxModule,
        CheckBoxModule,
        ColorPickerModule,
        DropDownListAllModule,
        ButtonModule,
        RouterModule.forChild(aztecAppRoutes)
    ],
    declarations: [],
    exports: [RouterModule]
})
export class AztecSampleModule { }

export const AztecSampleModuleForRoot: ModuleWithProviders<any> = RouterModule.forChild(aztecAppRoutes);
