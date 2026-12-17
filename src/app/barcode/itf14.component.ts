import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { BarcodeGeneratorComponent, BarcodeGeneratorModule, DisplayTextModel } from '@syncfusion/ej2-angular-barcode-generator';
import { ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { ChangeEventArgs as NumericChangeEventArgs, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
  selector: 'control-content',
  templateUrl: 'itf14.html',
  styleUrls: ['gs1-sample.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    BarcodeGeneratorModule,
    TextBoxModule,
    NumericTextBoxModule,
    CheckBoxModule,
    ColorPickerModule,
    DropDownListModule,
    ButtonModule,
    SBDescriptionComponent,
    SBActionDescriptionComponent
  ]
})
export class ITF14Component {
  @ViewChild('barcode') public barcode: BarcodeGeneratorComponent;
  public value: string = '12345678901231';
  public width: string = '300px';
  public height: string = '250px';
  public mode: 'SVG' | 'Canvas' = 'SVG';
  public displayText: DisplayTextModel = { text: 'Carton Identification', visibility: true };
  public backgroundColor: string = '#FFFFFF';
  public foreColor: string = '#000000';
  public margin = { left: 10, right: 10, top: 10, bottom: 10 };
  public bearerBar: 'None' | 'Horizontal' | 'Frame' = 'Frame';
  public bearerBarWidth: number = 5;
  public bearerBarOptions = [
    { value: 'None', text: 'None' },
    { value: 'Horizontal', text: 'Horizontal' },
    { value: 'Frame', text: 'Frame' }
  ];
  public dropDownFields = { text: 'text', value: 'value' };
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

  public bearerBarChange(args: ChangeEventArgs): void {
    this.bearerBar = args.value as 'None' | 'Horizontal' | 'Frame';
    this.refreshBarcode();
  }

  public bearerBarWidthChange(args: NumericChangeEventArgs): void {
    this.bearerBarWidth = args.value;
    this.refreshBarcode();
  }

  public download(): void {
    this.barcode.exportImage('ITF14', 'PNG');
  }

  private refreshBarcode(): void {
    this.errorMessage = '';
    this.barcode.dataBind();
  }
}
