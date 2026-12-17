import { Component, OnInit, ViewChild } from '@angular/core';
import { GridComponent, GridModule, HighlightService, EditService, PageService, ToolbarService } from '@syncfusion/ej2-angular-grids';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';
import { sensorData } from './highlight-cell-data';

@Component({
    selector: 'ej-grid-flash-cell',
    templateUrl: 'flash-cell.html',
    styleUrls: ['flash-cell.style.css'],
    providers: [HighlightService, EditService, PageService, ToolbarService],
    standalone: true,
    imports: [GridModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class FlashCellComponent implements OnInit {
    public data: any[] = [];
    public highlightSettings: any;
    public editSettings: any;
    public pageSettings: any;
    public toolbar: any;
    public randomSeed: number = 2026;
    public flashButtonsDisabled: boolean = false;

    @ViewChild('grid')
    public grid!: GridComponent;

    public ngOnInit(): void {
        this.data = sensorData;
        this.pageSettings = { pageSize: 20, pageCount: 7 };
        this.highlightSettings = {
            flashDuration: 300,
            fadeDuration: 800
        };
        this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' };
        this.toolbar = ['Add', 'Delete', 'Update', 'Cancel'];
    }

    public actionBegin(args: any): void {
        if (args.requestType === 'beginEdit' || args.requestType === 'add') {
            this.flashButtonsDisabled = true;
        }
    }

    public actionComplete(args: any): void {
        if (args.requestType === 'save' || args.requestType === 'cancel') {
            this.flashButtonsDisabled = false;
        }
    }

    public flashSingleCell(): void {
        this.grid.flashCells({
            rowNodes: [1],
            columns: ['Pressure'],
            highlightSettings: {
                flashDuration: 400,
                fadeDuration: 900
            }
        });
    }

    public flashMultipleRows(): void {
        this.grid.flashCells({
            rowNodes: [1, 4],
            highlightSettings: {
                flashDuration: 500,
                fadeDuration: 1000
            }
        });
    }

    public flashMultipleColumns(): void {
        this.grid.flashCells({
            columns: ['Voltage' , 'Current'],
            highlightSettings: {
                flashDuration: 500,
                fadeDuration: 1000
            }
        });
    }

    private getRandomIndex(length: number): number {
        this.randomSeed = (this.randomSeed * 48271) % 2147483647;
        return this.randomSeed % length;
    }

    public flashRandomCells(): void {
        const numericFields: string[] = [
            'Temperature',
            'Pressure',
            'Humidity',
            'Voltage',
            'Current',
            'SignalStrength'
        ];
        const currentRows: any[] = this.grid.currentViewData as any[];

        if (!currentRows.length) {
            return;
        }

        const cells: { rowIndex: number; field: string }[] = [];

        for (let rowIndex = 0; rowIndex < currentRows.length; rowIndex++) {
            for (let fieldIndex = 0; fieldIndex < numericFields.length; fieldIndex++) {
                cells.push({
                    rowIndex,
                    field: numericFields[fieldIndex]
                });
            }
        }

        for (let index = cells.length - 1; index > 0; index--) {
            const swapIndex = this.getRandomIndex(index + 1);
            const temp = cells[index];
            cells[index] = cells[swapIndex];
            cells[swapIndex] = temp;
        }

        cells.slice(0, 8).forEach((cell) => {
            const record = currentRows[cell.rowIndex];
            const sensorId = record.SensorID;
            const field = cell.field;
            const currentValue = Number(record[field]);
            const direction = this.getRandomIndex(2) === 0 ? -1 : 1;
            let updatedValue: number;

            if (field === 'Humidity') {
                updatedValue = Math.max(0, Math.min(100, currentValue + (3 * direction)));
            } else if (field === 'SignalStrength') {
                updatedValue = currentValue + (5 * direction);
            } else {
                const delta = parseFloat((((this.getRandomIndex(150) + 1) / 100) * direction).toFixed(2));
                updatedValue = parseFloat((currentValue + delta).toFixed(2));
            }

            this.grid.setCellValue(sensorId, field, updatedValue);
        });
    }
}
