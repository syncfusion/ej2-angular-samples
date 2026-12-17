import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { WorkflowDesignerComponent, WorkflowDesignerModule } from '@syncfusion/ej2-angular-workflow-designer';
import { manualWorkflow } from './data-source';

/**
 * Manual Trigger workflow designer sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'manual-trigger.html',
    styleUrls: ['workflow-sample-layout.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [WorkflowDesignerModule]
})
export class ManualTriggerComponent {
    @ViewChild('workflow') public workflow: WorkflowDesignerComponent;

    public onCreated(): void {
        this.workflow.loadWorkflow(manualWorkflow());
    }


}
