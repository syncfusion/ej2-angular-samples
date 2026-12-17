import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BarcodeGeneratorComponent, BarcodeGeneratorModule, DisplayTextModel } from '@syncfusion/ej2-angular-barcode-generator';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
  selector: 'control-content',
  templateUrl: 'gs1code128.html',
  styleUrls: ['gs1-sample.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    CommonModule, BarcodeGeneratorModule, TextBoxModule, NumericTextBoxModule, ColorPickerModule,
    CheckBoxModule,
    ButtonModule, SBDescriptionComponent, SBActionDescriptionComponent
  ]
})
export class GS1Code128Component {
  @ViewChild('barcode') public barcode: BarcodeGeneratorComponent;

  public value: string = '(01)09506000134352(17)261231(10)ABC123';
  public width: string = '300px';
  public height: string = '250px';
  public mode: 'SVG' | 'Canvas' = 'SVG';
  public displayText: DisplayTextModel = { text: 'Product Traceability', visibility: true };
  public backgroundColor: string = '#FFFFFF';
  public foreColor: string = '#000000';
  public margin = { left: 10, right: 10, top: 10, bottom: 10 };
  public errorMessage: string = '';

  public invalidInput(args: ValidateEvent): void {
    this.errorMessage = args.message;
  }

  public valueChange(args: { value: string }): void {
    this.value = args.value;
    this.refreshBarcode();
  }

  public displayTextChange(args: { value: string }): void {
    this.displayText = { ...this.displayText, text: args.value };
    this.refreshBarcode();
  }

  public widthChange(args: NumericChangeEventArgs): void {
    if (args.value > 0) {
      this.width = args.value + 'px';
      this.refreshBarcode();
    }
  }

  public heightChange(args: NumericChangeEventArgs): void {
    if (args.value > 0) {
      this.height = args.value + 'px';
      this.refreshBarcode();
    }
  }

  public textVisibilityChange(args: { checked: boolean }): void {
    this.displayText = { ...this.displayText, visibility: args.checked };
    this.refreshBarcode();
  }

  public svgModeChange(args: { checked: boolean }): void {
    this.mode = args.checked ? 'SVG' : 'Canvas';
    this.refreshBarcode();
  }

  public bgColorChange(args: ColorPickerEventArgs): void {
    this.backgroundColor = args.currentValue.hex;
    this.refreshBarcode();
  }

  public foreColorChange(args: ColorPickerEventArgs): void {
    this.foreColor = args.currentValue.hex;
    this.refreshBarcode();
  }

  public marginLeftChange(args: NumericChangeEventArgs): void {
    this.margin.left = args.value;
    this.refreshBarcode();
  }

  public marginRightChange(args: NumericChangeEventArgs): void {
    this.margin.right = args.value;
    this.refreshBarcode();
  }

  public marginTopChange(args: NumericChangeEventArgs): void {
    this.margin.top = args.value;
    this.refreshBarcode();
  }

  public marginBottomChange(args: NumericChangeEventArgs): void {
    this.margin.bottom = args.value;
    this.refreshBarcode();
  }

  public download(): void {
    this.barcode.exportImage('GS1Code128', 'PNG');
  }

  private refreshBarcode(): void {
    this.errorMessage = '';
    this.barcode.dataBind();
  }
}
