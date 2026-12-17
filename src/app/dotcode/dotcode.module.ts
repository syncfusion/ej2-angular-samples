/**
 * DotCode Samples
 */
import { NgModule, ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';

import { DotCodeGeneratorModule } from '@syncfusion/ej2-angular-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, ColorPickerModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListAllModule } from '@syncfusion/ej2-angular-dropdowns';

// DotCode Components
import { DotCodeComponent } from './dotcode.component';
import { GS1DotCodeComponent } from './gs1dotcode.component';

export const dotcodeAppRoutes: Object[] = [
    {
        path: ':theme/dotcode/dotcode', component: DotCodeComponent,
        name: 'DotCode', order: '01', category: 'Getting Started', type: 'new',
        description: 'This sample demonstrates how to generate a DotCode barcode. Its dot-based matrix is designed for compact, high-capacity data marking and can be adapted to different label layouts.',
    },
    {
        path: ':theme/dotcode/gs1dotcode', component: GS1DotCodeComponent,
        name: 'GS1 DotCode', order: '01', category: 'Getting Started', type: 'new',
        description: 'This sample demonstrates how to generate a GS1 DotCode barcode. It encodes GS1 application identifiers in a compact dot-based matrix for dense packaging and traceability labels.',
    },
];

@NgModule({
    imports: [
        DotCodeGeneratorModule,
        TextBoxModule,
        NumericTextBoxModule,
        CheckBoxModule,
        ColorPickerModule,
        DropDownListAllModule,
        ButtonModule,
        RouterModule.forChild(dotcodeAppRoutes)
    ],
    declarations: [],
    exports: [RouterModule]
})
export class DotcodeSampleModule { }

export const DotcodeSampleModuleForRoot: ModuleWithProviders<any> = RouterModule.forChild(dotcodeAppRoutes);
