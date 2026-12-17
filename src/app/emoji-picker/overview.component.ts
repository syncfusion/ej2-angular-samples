import { Component, ElementRef, AfterViewInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { EmojiPickerComponent, EmojiPickerModule, EmojiSelectEventArgs, EmojiPickerItemModel } from '@syncfusion/ej2-angular-emoji-picker';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'overview.component.html',
    styleUrls: ['overview.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [EmojiPickerModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class OverviewComponent implements AfterViewInit {
    @ViewChild('picker') public picker: EmojiPickerComponent;
    public emoji: string = '';
    public hasValue: boolean = false;
    public name: string = 'No emoji selected yet';
    public code: string = '';
    public category: string = '';

    ngAfterViewInit(): void {
        // The component overwrites the host aria-label at render; reapply a meaningful label.
        this.picker.element.setAttribute('aria-label', 'Choose an emoji');
    }

    public onSelect(args: EmojiSelectEventArgs): void {
        const item: EmojiPickerItemModel = args.item;
        this.emoji = item.value;
        this.hasValue = true;
        this.name = item.name;
        this.code = this.toCodePoints(item.value);
        this.category = item.groupBy ? item.groupBy : 'Category';
    }

    private toCodePoints(value: string): string {
        let points: string[] = [];
        for (let i: number = 0; i < value.length; i++) {
            let code: number = value.charCodeAt(i);
            if (code >= 0xD800 && code <= 0xDBFF && i + 1 < value.length) {
                let next: number = value.charCodeAt(i + 1);
                if (next >= 0xDC00 && next <= 0xDFFF) {
                    code = (code - 0xD800) * 0x400 + next - 0xDC00 + 0x10000;
                    i++;
                }
            }
            let hex: string = code.toString(16).toUpperCase();
            while (hex.length < 4) {
                hex = '0' + hex;
            }
            points.push('U+' + hex);
        }
        return points.join(' ');
    }
}
