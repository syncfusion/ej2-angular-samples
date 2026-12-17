import { AfterViewInit, Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { PDF417Generator, DisplayTextModel, PDF417GeneratorModule } from '@syncfusion/ej2-angular-barcode-generator';
import { TextBoxModule, NumericTextBoxModule, ColorPickerModule } from '@syncfusion/ej2-angular-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { PDF417ErrorCorrectionLevel } from '@syncfusion/ej2-barcode-generator/src/barcode/enum/enum';
import { PDF417CompactionMode, BarcodeExportType } from '@syncfusion/ej2-barcode-generator/src/barcode/enum/enum';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';
import { ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { SBDescriptionComponent } from '../common/dp.component';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { CheckBoxModule, ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'pdf417.html',
    styleUrls: ['barcode-style.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [SBActionDescriptionComponent, PDF417GeneratorModule, TextBoxModule, NumericTextBoxModule, CheckBoxModule, ColorPickerModule, DropDownListModule, SBDescriptionComponent, ButtonModule]
})
export class PDF417Component implements AfterViewInit {
  @ViewChild('barcode')
  public barcode: PDF417Generator;

  public invalidMessage: string = '';
  public symbolInfoMessage: string = '';
  public rows: number = 31;
  public columns: number = 4;

  public ngAfterViewInit(): void {
    this.showSymbol();
  }

  public invalidInput(args: ValidateEvent): void {
    this.invalidMessage = args.message;
    this.symbolInfoMessage = '';
  }

  private showSymbol(): void {
    const info = this.barcode.symbolInfo;
    if (!info) {
      return;
    }
    this.invalidMessage = '';
    this.symbolInfoMessage = info.rows + ' rows x ' + info.columns + ' columns, error correction level ' +
      info.errorCorrectionLevel + '.';
  }

  private refreshBarcode(): void {
    this.barcode.dataBind();
    this.showSymbol();
  }

  private showInvalid(message: string): void {
    this.invalidMessage = message;
    this.symbolInfoMessage = '';
  }

  private applyRowsAndColumns(): void {
    if (isNaN(this.rows) || isNaN(this.columns)) {
      return;
    }
    if (this.rows === 1 || this.rows === 2) {
      this.showInvalid('The number of rows must be 0 (auto) or 3-90, and enough to hold the value.');
      return;
    }
    if (this.rows > 0 && this.columns > 0 && this.rows * this.columns > 928) {
      this.showInvalid('Rows x columns must not exceed 928 codewords.');
      return;
    }
    this.barcode.rows = this.rows;
    this.barcode.columns = this.columns;
    this.refreshBarcode();
  }

  // Error correction level collection
  public errorCorrectionLevelValue: { [key: string]: Object }[] = [
    { value: PDF417ErrorCorrectionLevel.Auto, text: 'Auto' },
    { value: PDF417ErrorCorrectionLevel.Level0, text: 'Level 0' },
    { value: PDF417ErrorCorrectionLevel.Level1, text: 'Level 1' },
    { value: PDF417ErrorCorrectionLevel.Level2, text: 'Level 2' },
    { value: PDF417ErrorCorrectionLevel.Level3, text: 'Level 3' },
    { value: PDF417ErrorCorrectionLevel.Level4, text: 'Level 4' },
    { value: PDF417ErrorCorrectionLevel.Level5, text: 'Level 5' },
    { value: PDF417ErrorCorrectionLevel.Level6, text: 'Level 6' },
    { value: PDF417ErrorCorrectionLevel.Level7, text: 'Level 7' },
    { value: PDF417ErrorCorrectionLevel.Level8, text: 'Level 8' },
  ];

  // Compaction mode collection (PDF417CompactionMode is a string-literal union type, not an enum)
  public compactionModeValue: { [key: string]: Object }[] = [
    { value: 'Auto', text: 'Auto' },
    { value: 'Text', text: 'Text' },
    { value: 'Numeric', text: 'Numeric' },
    { value: 'Byte', text: 'Byte' },
  ];

  // Initial dropdown values
  public errorCorrectionValue: PDF417ErrorCorrectionLevel = PDF417ErrorCorrectionLevel.Auto;
  public compactionMode: PDF417CompactionMode = 'Auto';

  public barcodevalueOnChange(args) {
    this.barcode.value = args.value.toString();
    this.refreshBarcode();
  }

  public onWidthChange(args: NumericChangeEventArgs) {
    this.barcode.width = args.value.toString();
    this.refreshBarcode();
  }
  public onheightChange(args: NumericChangeEventArgs) {
    this.barcode.height = args.value.toString();
    this.refreshBarcode();
  }

  public onRowsChange(args: NumericChangeEventArgs) {
    this.rows = args.value;
    this.applyRowsAndColumns();
  }

  public onColumnsChange(args: NumericChangeEventArgs) {
    this.columns = args.value;
    this.applyRowsAndColumns();
  }

  public textVisibilityChange(args: CheckBoxChangeEventArgs) {
    this.barcode.displayText.visibility = args.checked;
    this.refreshBarcode();
  }

  public isCompactChange(args: CheckBoxChangeEventArgs) {
    this.barcode.isCompact = args.checked;
    this.refreshBarcode();
  }

  public bgColorChange(args: ColorPickerEventArgs) {
    this.barcode.backgroundColor = args.currentValue.hex;
    this.refreshBarcode();
  }
  public foreColorChange(args: ColorPickerEventArgs) {
    this.barcode.foreColor = args.currentValue.hex;
    this.refreshBarcode();
  }

  public rowHeightRatioChange(args: NumericChangeEventArgs) {
    this.barcode.rowHeightRatio = args.value;
    this.refreshBarcode();
  }

  public errorCorrectionOnChange(args: ChangeEventArgs) {
    this.barcode.errorCorrectionLevel = Number(args.itemData.value) as PDF417ErrorCorrectionLevel;
    this.refreshBarcode();
  }

  public compactionModeOnChange(args: ChangeEventArgs) {
    this.barcode.compactionMode = (args.itemData.value as PDF417CompactionMode);
    this.refreshBarcode();
  }

  public displayTextMethod: DisplayTextModel = {
    text: 'Inventory Tag',
    visibility: true
  };

  public displayTextOnChange(args) {
    this.barcode.displayText.text = args.value.toString();
    this.refreshBarcode();
  }

  public btnClick() {
    this.barcode.exportImage("PDF417", <BarcodeExportType>'PNG');
  }

  public xDimension: number = 2;
  public sizeModeValue: { [key: string]: Object }[] = [
    { value: 'Fit', text: 'Fit' },
    { value: 'XDimension', text: 'XDimension' }
  ];

  public sizeModeOnChange(args: ChangeEventArgs) {
    this.barcode.setProperties({
      sizeMode: args.value as any,
      xDimension: Number(this.xDimension)
    });
    this.barcode.refresh();
  }

  public xDimensionChange(args: NumericChangeEventArgs) {
    if (args.value === null) {
      return;
    }
    this.xDimension = Number(args.value);
    this.barcode.setProperties({ xDimension: this.xDimension });
    this.barcode.refresh();
  }
}
