import { AfterViewInit, Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { DataMatrixGenerator, DataMatrixGeneratorModule, DisplayTextModel } from '@syncfusion/ej2-angular-barcode-generator';
import { ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { ChangeEventArgs as NumericChangeEventArgs, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { DataMatrixSize, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { DataMatrixEncoding } from '@syncfusion/ej2-barcode-generator/src/barcode/enum/enum';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
  selector: 'control-content',
  templateUrl: 'gs1datamatrix.html',
  styleUrls: ['gs1-sample.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    DataMatrixGeneratorModule,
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
export class GS1DataMatrixComponent implements AfterViewInit {
  @ViewChild('barcode') public barcode: DataMatrixGenerator;
  public value = '(01)09506000134369(17)280131(10)LOT001';
  public width = '300px';
  public height = '250px';
  public mode: 'SVG' | 'Canvas' = 'SVG';
  public displayText: DisplayTextModel = { text: 'Healthcare Traceability', visibility: true };
  public backgroundColor = '#FFFFFF';
  public foreColor = '#000000';
  public margin = { left: 10, right: 10, top: 10, bottom: 10 };
  public size: DataMatrixSize = DataMatrixSize.Auto;
  public encoding: DataMatrixEncoding = 'Auto' as DataMatrixEncoding;
  public encodingOptions = [
    { value: 'Auto' as DataMatrixEncoding, text: 'Auto' },
    { value: 'ASCII' as DataMatrixEncoding, text: 'ASCII' },
    { value: 'ASCIINumeric' as DataMatrixEncoding, text: 'ASCII Numeric' }
  ];
  public sizeOptions = [
    { value: DataMatrixSize.Auto, text: 'Auto' },
    ...Object.keys(DataMatrixSize)
      .filter(key => key.startsWith('Size'))
      .map(key => ({ value: DataMatrixSize[key as keyof typeof DataMatrixSize], text: key.replace('Size', '').replace('x', ' x ') }))
  ];
  public dropDownFields = { text: 'text', value: 'value' };
  public errorMessage = '';

  public ngAfterViewInit(): void {
    this.barcode.enableGS1 = true;
    this.barcode.dataBind();
  }

  public invalidInput(args: ValidateEvent): void {
    this.errorMessage = args.message;
  }

  public valueChange(args: { value: string }): void {
    this.value = args.value;
    this.refresh();
  }

  public displayTextChange(args: { value: string }): void {
    this.displayText.text = args.value;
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

  public sizeChange(args: ChangeEventArgs): void {
    this.size = args.value as DataMatrixSize;
    this.refresh();
  }

  public encodingChange(args: ChangeEventArgs): void {
    this.encoding = args.value as DataMatrixEncoding;
    this.refresh();
  }

  public download(): void {
    this.barcode.exportImage('GS1DataMatrix', 'PNG');
  }

  private refresh(): void {
    this.errorMessage = '';
    this.barcode.dataBind();
  }
}
