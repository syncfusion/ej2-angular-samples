import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import { dataMappingWorkflow } from './data-source';

/**
 * Data Mapping with Expressions workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'data-mapping-with-expressions.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule]
})
export class DataMappingWithExpressionsComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;

    public onCreated(): void {
        this.workflow.loadWorkflow(dataMappingWorkflow());
    }


}
