import { Component, ViewEncapsulation } from '@angular/core';
import { FieldSettingsModel } from '@syncfusion/ej2-dropdowns';
import { ListBoxComponent, VirtualScroll, ListBoxModule } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
/**
 * ListBox Virtualization Sample
 */
ListBoxComponent.Inject(VirtualScroll);

const firstNames: string[] = [
    'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
    'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
    'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
    'Liam', 'Ella', 'Mason'
];

const lastNames: string[] = [
    'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
    'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
    'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
    'Allen', 'Young', 'King', 'Scott'
];

@Component({
    selector: 'control-content',
    templateUrl: 'virtual-scroll.html',
    styleUrls: ['virtual-scroll.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [ListBoxModule, SBActionDescriptionComponent, SBDescriptionComponent]
})

export class VirtualScrollListBoxComponent {
    // defined the array of employee records
    public records: { [key: string]: Object }[] = [];
    // maps the appropriate column to fields property
    public fields: FieldSettingsModel = { text: 'text', value: 'id' };

    constructor() {
        for (let i: number = 1; i <= 150; i++) {
            this.records.push({
                id: 'emp' + i,
                text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
            });
        }
    }
}
