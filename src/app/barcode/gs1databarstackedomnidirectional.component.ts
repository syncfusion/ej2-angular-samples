import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { BarcodeGeneratorComponent, BarcodeGeneratorModule, DisplayTextModel } from '@syncfusion/ej2-angular-barcode-generator';
import { ChangeEventArgs as NumericChangeEventArgs, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
  selector: 'control-content',
  templateUrl: 'gs1databarstackedomnidirectional.html',
  styleUrls: ['gs1-sample.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    BarcodeGeneratorModule,
    TextBoxModule,
    NumericTextBoxModule,
    CheckBoxModule,
    ColorPickerModule,
    ButtonModule,
    SBDescriptionComponent,
    SBActionDescriptionComponent
  ]
})
export class GS1DataBarStackedOmnidirectionalComponent {
  @ViewChild('barcode') public barcode: BarcodeGeneratorComponent;
  public value = '12345678901231';
  public width = '300px';
  public height = '250px';
  public mode: 'SVG' | 'Canvas' = 'SVG';
  public displayText: DisplayTextModel = { text: 'Compact Retail Scanning', visibility: true };
  public backgroundColor = '#FFFFFF';
  public foreColor = '#000000';
  public margin = { left: 10, right: 10, top: 10, bottom: 10 };
  public errorMessage = '';

  public invalidInput(args: ValidateEvent): void {
    this.errorMessage = args.message;
  }

  public valueChange(args: { value: string }): void {
    this.value = args.value;
    this.refresh();
  }

  public displayTextChange(args: { value: string }): void {
    this.displayText = { ...this.displayText, text: args.value };
    this.refresh();
  }

  public widthChange(args: NumericChangeEventArgs): void {
    if (args.value > 0) {
      this.width = args.value + 'px';
      this.refresh();
    }
  }

  public heightChange(args: NumericChangeEventArgs): void {
    if (args.value > 0) {
      this.height = args.value + 'px';
      this.refresh();
    }
  }

  public textVisibilityChange(args: { checked: boolean }): void {
    this.displayText = { ...this.displayText, visibility: args.checked };
    this.refresh();
  }

  public svgModeChange(args: { checked: boolean }): void {
    this.mode = args.checked ? 'SVG' : 'Canvas';
    this.refresh();
  }

  public bgColorChange(args: ColorPickerEventArgs): void {
    this.backgroundColor = args.currentValue.hex;
    this.refresh();
  }

  public foreColorChange(args: ColorPickerEventArgs): void {
    this.foreColor = args.currentValue.hex;
    this.refresh();
  }

  public marginLeftChange(args: NumericChangeEventArgs): void {
    this.margin.left = args.value;
    this.refresh();
  }

  public marginRightChange(args: NumericChangeEventArgs): void {
    this.margin.right = args.value;
    this.refresh();
  }

  public marginTopChange(args: NumericChangeEventArgs): void {
    this.margin.top = args.value;
    this.refresh();
  }

  public marginBottomChange(args: NumericChangeEventArgs): void {
    this.margin.bottom = args.value;
    this.refresh();
  }

  public download(): void {
    this.barcode.exportImage('GS1DataBarStackedOmnidirectional', 'PNG');
  }

  private refresh(): void {
    this.errorMessage = '';
    this.barcode.dataBind();
  }
}
