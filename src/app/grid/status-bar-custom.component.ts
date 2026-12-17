import { Component, ElementRef, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Button } from '@syncfusion/ej2-buttons';
import { FilterService, FilterSettingsModel, GridComponent, GridModule, SelectionService, SelectionSettingsModel, SortService, StatusBarService, StatusBarSettingsModel } from '@syncfusion/ej2-angular-grids';
import { marketStockData } from './data';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';

@Component({
    selector: 'ej2-grid-status-bar-custom',
    templateUrl: 'status-bar-custom.html',
    styleUrls: ['status-custom.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [FilterService, SelectionService, SortService, StatusBarService],
    standalone: true,
    imports: [GridModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class StatusBarCustomComponent implements OnInit {
    @ViewChild('grid')
    public grid?: GridComponent;

    @ViewChild('eventLog')
    public eventLog!: ElementRef<HTMLDivElement>;

    public data: Object[] = marketStockData;
    public allowSelection: boolean = true;
    public allowFiltering: boolean = true;
    public allowSorting: boolean = true;
    public selectionSettings: SelectionSettingsModel = { mode: 'Row', type: 'Multiple' };
    public filterSettings: FilterSettingsModel = { type: 'Excel' };
    public statusBarSettings: StatusBarSettingsModel;

    public ngOnInit(): void {
        this.statusBarSettings = {
            items: [
                {
                    key: 'totalCount',
                    type: 'Custom',
                    position: 'Left',
                    statusPanelParams: { template: (context: { totalCount: number }): HTMLElement => this.totalRecordsTemplate(context) }
                },
                {
                    key: 'filteredCount',
                    type: 'Custom',
                    position: 'Right',
                    statusPanelParams: { template: (context: { filteredCount: number }): HTMLElement => this.filteredRecordsTemplate(context) }
                },
                {
                    key: 'selectedCount',
                    type: 'Custom',
                    position: 'Right',
                    statusPanelParams: { template: (context: { selectedCount: number }): HTMLElement => this.selectedRecordsTemplate(context) }
                }
            ]
        };
    }

    public clearLog(): void {
        this.eventLog.nativeElement.textContent = '';
    }

    private createStatusPanel(label: string, className: string, count: number): HTMLElement {
        const panel: HTMLElement = document.createElement('div');
        panel.className = 'market-summary-panel ' + className;

        const panelLabel: HTMLElement = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = label + ':';

        const panelValue: HTMLElement = document.createElement('span');
        panelValue.className = 'panel-value';
        panelValue.textContent = count + ' Records';

        panel.appendChild(panelLabel);
        panel.appendChild(panelValue);
        return panel;
    }

    private totalRecordsTemplate(context: { totalCount: number }): HTMLElement {
        return this.createStatusPanel('Total Data Count', 'market-summary', context.totalCount);
    }

    private filteredRecordsTemplate(context: { filteredCount: number }): HTMLElement {
        return this.createStatusPanel('Filtered Records', 'filtered-records', context.filteredCount);
    }

    private selectedRecordsTemplate(context: { selectedCount: number }): HTMLElement {
        const panel: HTMLElement = document.createElement('div');
        panel.className = 'market-summary-panel selected-records';

        const panelLabel: HTMLElement = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = 'Selected Records:';
        panel.appendChild(panelLabel);

        const buttonElement: HTMLButtonElement = document.createElement('button');
        const selectedRowsButton: Button = new Button({
            content: 'Click Me',
            cssClass: 'selected-rows-button'
        });
        selectedRowsButton.appendTo(buttonElement);
        buttonElement.onclick = () => {
            console.log('Selected Row Count:', context.selectedCount);

            const eventLog: HTMLElement | undefined = this.eventLog?.nativeElement;
            if (eventLog) {
                const eventMessage: HTMLElement = document.createElement('div');
                eventMessage.className = 'console-message';
                eventMessage.textContent = 'Selected Row Count: ' + context.selectedCount;
                const separator: HTMLElement = document.createElement('hr');
                eventLog.insertBefore(eventMessage, eventLog.firstChild);
                eventLog.insertBefore(separator, eventMessage.nextSibling);
            }
        };
        panel.appendChild(buttonElement);
        return panel;
    }
}