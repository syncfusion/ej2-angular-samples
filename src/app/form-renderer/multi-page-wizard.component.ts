import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    FormRendererComponent,
    FormRendererModule,
    Schema
} from '@syncfusion/ej2-angular-form-renderer';
import { pagingSchema } from './datasource';

@Component({
    selector: 'control-content',
    templateUrl: 'multi-page-wizard.html',
    styleUrls: ['form-renderer.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [FormRendererModule]
})
export class MultiPageWizardFormRendererController {

    @ViewChild('formObj') public formObj!: FormRendererComponent;

    public pageSchema: Schema = pagingSchema;
}