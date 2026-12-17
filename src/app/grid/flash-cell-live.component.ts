import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { GridComponent, GridModule, HighlightService, PageService } from '@syncfusion/ej2-angular-grids';
import { SwitchAllModule } from '@syncfusion/ej2-angular-buttons';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';
import { sensorData } from './highlight-cell-data';

@Component({
    selector: 'ej-grid-flash-cell-live',
    templateUrl: 'flash-cell-live.html',
    styleUrls: ['flash-cell-live.style.css'],
    providers: [HighlightService, PageService],
    standalone: true,
    imports: [GridModule, SwitchAllModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class FlashCellLiveComponent implements OnInit, OnDestroy {
    public data: any[] = [];
    public highlightSettings: any;
    public pageSettings: any;
    public randomSeed: number = 2026;
    public liveUpdatesEnabled: boolean = true;
    private liveUpdateTimer: ReturnType<typeof setInterval> | null = null;

    @ViewChild('grid')
    public grid!: GridComponent;

    public ngOnInit(): void {
        this.data = sensorData;
        this.pageSettings = { pageSize: 20, pageCount: 7 };
        this.highlightSettings = {
            flashDuration: 1000,
            fadeDuration: 1500
        };
    }
    public onGridCreated(): void {
        this.liveUpdateChange({ checked: this.liveUpdatesEnabled });
    }
    public liveUpdateChange(args: { checked: boolean }): void {
        this.liveUpdatesEnabled = args.checked;
        if (args.checked && !this.liveUpdateTimer) {
            this.liveUpdateTimer = setInterval(() => this.flashRandomCells(), 70);
        } else if (!args.checked) {
            this.stopLiveUpdates();
        }
    }

    public ngOnDestroy(): void {
        this.stopLiveUpdates();
    }

    private stopLiveUpdates(): void {
        if (this.liveUpdateTimer) {
            clearInterval(this.liveUpdateTimer);
            this.liveUpdateTimer = null;
        }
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

        cells.slice(0, 1).forEach((cell) => {
            const record = currentRows[cell.rowIndex];
            const sensorId = record.SensorID;
            const field = cell.field;
            const currentValue = Number(record[field]);
            const direction = this.getRandomIndex(2) === 0 ? -1 : 1;
            let updatedValue: number;

            if (field === 'Humidity') {
                updatedValue = Math.max(0, Math.min(100, Math.round(currentValue + (3 * direction))));
            } else if (field === 'SignalStrength') {
                updatedValue = Math.round(currentValue + (5 * direction));
            } else {
                const change = this.getRandomIndex(10) + 1;
                updatedValue = Math.round(currentValue + (change * direction));
            }

            this.grid.setCellValue(sensorId, field, updatedValue);
        });
    }
}
