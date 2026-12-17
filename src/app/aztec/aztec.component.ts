import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { ChangeEventArgs as NumericChangeEventArgs, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { AztecGeneratorModule } from '@syncfusion/ej2-angular-barcode-generator';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
  selector: 'control-content',
  templateUrl: 'aztec.html',
  styleUrls: ['aztec-sample.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    AztecGeneratorModule,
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
export class AztecComponent {
  @ViewChild('barcode') public barcode: any;
  public value = 'TKT-7842|2026-07-18|GA-042|ADMIT-1';
  public width = '300px';
  public height = '250px';
  public mode: 'SVG' | 'Canvas' = 'SVG';
  public displayText = { text: 'Summer Fest | GA 42', visibility: true };
  public backgroundColor = '#FFFFFF';
  public foreColor = '#000000';
  public margin = { left: 10, right: 10, top: 10, bottom: 10 };
  public symbolForm = 'Auto';
  public layers = 0;
  public errorCorrectionPercentage = 23;
  public maxLayers = 32;
  public symbolFormOptions = [
    { value: 'Auto', text: 'Auto' }, { value: 'Compact', text: 'Compact' }, { value: 'Full', text: 'Full' }
  ];
  public dropDownFields = { text: 'text', value: 'value' };
  public errorMessage = '';
  public invalidInput(args: ValidateEvent): void {
    this.errorMessage = args.message;
  }

  public valueChange(args: { value: string }): void {
    this.value = args.value;
    this.clearError();
  }

  public displayTextChange(args: { value: string }): void {
    this.displayText = { ...this.displayText, text: args.value };
    this.clearError();
  }

  public widthChange(args: NumericChangeEventArgs): void {
    if (args.value > 0) {
      this.width = args.value + 'px';
      this.clearError();
    }
  }

  public heightChange(args: NumericChangeEventArgs): void {
    if (args.value > 0) {
      this.height = args.value + 'px';
      this.clearError();
    }
  }

  public textVisibilityChange(args: { checked: boolean }): void {
    this.displayText = { ...this.displayText, visibility: args.checked };
    this.clearError();
  }

  public svgModeChange(args: { checked: boolean }): void {
    this.mode = args.checked ? 'SVG' : 'Canvas';
    this.clearError();
  }

  public bgColorChange(args: ColorPickerEventArgs): void {
    this.backgroundColor = args.currentValue.hex;
    this.clearError();
  }

  public foreColorChange(args: ColorPickerEventArgs): void {
    this.foreColor = args.currentValue.hex;
    this.clearError();
  }

  public marginLeftChange(args: NumericChangeEventArgs): void {
    this.margin = { ...this.margin, left: args.value };
    this.clearError();
  }

  public marginRightChange(args: NumericChangeEventArgs): void {
    this.margin = { ...this.margin, right: args.value };
    this.clearError();
  }

  public marginTopChange(args: NumericChangeEventArgs): void {
    this.margin = { ...this.margin, top: args.value };
    this.clearError();
  }

  public marginBottomChange(args: NumericChangeEventArgs): void {
    this.margin = { ...this.margin, bottom: args.value };
    this.clearError();
  }

  public symbolFormChange(args: ChangeEventArgs): void {
    if (args.itemData) {
      this.symbolForm = String(args.itemData.value);
      this.maxLayers = this.symbolForm === 'Compact' ? 4 : 32;
      if (this.layers > this.maxLayers) {
        this.layers = this.maxLayers;
      }
    }
    this.clearError();
  }

  public layersChange(args: NumericChangeEventArgs): void {
    if (args.value !== null && args.value !== undefined) {
      this.layers = args.value;
    }
    this.clearError();
  }

  public errorCorrectionChange(args: NumericChangeEventArgs): void {
    if (args.value !== null && args.value !== undefined) {
      this.errorCorrectionPercentage = args.value;
    }
    this.clearError();
  }

  public download(): void {
    this.barcode.exportImage('Aztec', 'PNG');
  }

  private clearError(): void {
    this.errorMessage = '';
  }
}
