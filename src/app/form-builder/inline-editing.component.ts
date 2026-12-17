import { Component, ViewEncapsulation } from '@angular/core';
import { FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';
import { FormBuilder, InlineEditing, Schema } from '@syncfusion/ej2-form-builder';

FormBuilder.Inject(InlineEditing);

/**
 * Default FormBuilder Controller
 */
@Component({
   selector: 'control-content',
   templateUrl: 'inline-editing.html',
   styleUrls: ['form-builder.css'],
   encapsulation: ViewEncapsulation.None,
   standalone: true,
   imports: [FormBuilderModule]
})
export class InlineEditingFormBuilderController {
    public schema: any = {
        "properties": {
        },
        "layout": [],
        "settings": {
            "name": "Untitled Form",
            "width": "100%"
        }
    }
}
