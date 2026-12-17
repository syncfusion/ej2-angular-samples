import { Component, ViewEncapsulation, Inject } from '@angular/core';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { NumericTextBoxModule, ChangeEventArgs } from '@syncfusion/ej2-angular-inputs';
@Component({
    selector: 'control-content',
    styleUrls: ['search-navigation-style.css'],
    templateUrl: 'search-navigation.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [DatePickerModule, NumericTextBoxModule]
})
export class SearchNavigationDatePickerComponent {

    public searchDelay: number = 200;

    constructor( @Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['search-navigation-style.css'];
    }

    public onDelayChange(args: ChangeEventArgs): void {
        this.searchDelay = args.value as number;
    }

}
