import { AfterViewInit, Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { QRCodeGenerator, QRCodeGeneratorModule, DisplayTextModel } from '@syncfusion/ej2-angular-barcode-generator';
import { ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { ChangeEventArgs as NumericChangeEventArgs, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { ErrorCorrectionLevel, QRCodeVersion, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
  selector: 'control-content',
  templateUrl: 'gs1qrcode.html',
  styleUrls: ['gs1-sample.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    QRCodeGeneratorModule,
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
export class GS1QRCodeComponent implements AfterViewInit {
  @ViewChild('barcode') public barcode: QRCodeGenerator;
  public value = '(01)09506000134352(17)271231(10)ABC123';
  public width = '300px';
  public height = '250px';
  public mode: 'SVG' | 'Canvas' = 'SVG';
  public displayText: DisplayTextModel = { text: 'Consumer Engagement', visibility: true };
  public backgroundColor = '#FFFFFF';
  public foreColor = '#000000';
  public margin = { left: 0, right: 0, top: 0, bottom: 0 };
  public errorCorrectionLevel: ErrorCorrectionLevel = ErrorCorrectionLevel.Medium;
  public selectedVersion: QRCodeVersion = QRCodeVersion.Auto;
  public version: QRCodeVersion | undefined;
  public errorOptions = [
    { value: ErrorCorrectionLevel.Low, text: 'Low' },
    { value: ErrorCorrectionLevel.Medium, text: 'Medium' },
    { value: ErrorCorrectionLevel.Quartile, text: 'Quartile' },
    { value: ErrorCorrectionLevel.High, text: 'High' }
  ];
  public versionOptions = [
    { value: QRCodeVersion.Auto, text: 'Auto' },
    ...Array.from({ length: 40 }, (_, index) => {
      const key = `Version${String(index + 1).padStart(2, '0')}` as keyof typeof QRCodeVersion;
      return { value: QRCodeVersion[key], text: String(index + 1) };
    })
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

  public errorCorrectionChange(args: ChangeEventArgs): void {
    this.errorCorrectionLevel = Number(args.itemData.value) as ErrorCorrectionLevel;
    this.refresh();
  }
  public versionChange(args: ChangeEventArgs): void {
    this.selectedVersion = Number(args.itemData.value) as QRCodeVersion;
    this.version = this.selectedVersion === QRCodeVersion.Auto ? undefined : this.selectedVersion;
    this.refresh();
  }
  public download(): void {
    this.barcode.exportImage('GS1QRCode', 'PNG');
  }

  private refresh(): void {
    this.errorMessage = '';
    this.barcode.dataBind();
  }
}
