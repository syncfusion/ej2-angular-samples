import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { closest } from '@syncfusion/ej2-base';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
    EmojiPickerComponent,
    EmojiPickerModule,
    EmojiPickerModel,
    EmojiSearchEventArgs,
    EmojiSelectEventArgs,
    EmojiPickerBeforeOpenCloseEventArgs
} from '@syncfusion/ej2-angular-emoji-picker';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { SBDescriptionComponent } from '../common/dp.component';

interface LogEntry { name: string; description: string; detail?: string; time: string; }

@Component({
    selector: 'control-content',
    templateUrl: 'api.component.html',
    styleUrls: ['api.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [CommonModule, EmojiPickerModule, DropDownListModule, NumericTextBoxModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class ApiComponent {
    @ViewChild('picker') public picker: EmojiPickerComponent;
    public iconOptions: string[] = ['Smile', 'Heart', 'Star'];
    public events: LogEntry[] = [];
    public selection: string = 'No emoji selected yet';
    public destroyed: boolean = false;
    public state: EmojiPickerModel = {
        enableSearch: true,
        showRecent: true,
        disabled: false,
        enableRtl: false,
        enablePersistence: false,
        items: [],
        iconCss: 'e-icons e-emoji',
        popupWidth: 'auto',
        popupHeight: 'auto'
    };

    // Event logging
    public logEvent(name: string, description: string, detail?: string): void {
        const entry: LogEntry = { name: name, description: description, detail: detail, time: new Date().toLocaleTimeString() };
        this.events = [entry].concat(this.events).slice(0, 20);
    }

    public clearLog(): void {
        this.events = [];
    }

    // Update picker properties
    public update(properties: Partial<EmojiPickerModel>): void {
        this.state = Object.assign({}, this.state, properties);
    }

    public onCreated(picker: EmojiPickerComponent): void {
        // The component overwrites the host aria-label at render; reapply a meaningful label.
        picker.element.setAttribute('aria-label', 'Choose an emoji');
        this.logEvent('created', 'event is called');
    }

    public onSearch(args: EmojiSearchEventArgs): void {
        this.logEvent('search', 'event is called', '"' + args.query + '", ' + args.items.length + ' results');
    }

    public onSelect(args: EmojiSelectEventArgs): void {
        this.selection = args.item.value + ' ' + args.item.name;
        this.logEvent('select', 'event is called', args.item.value + ', ' + args.item.name + ', source: ' + args.source);
    }

    public onBeforeClose(args: EmojiPickerBeforeOpenCloseEventArgs): void {
        const target: EventTarget = args.event && args.event.target;
        args.cancel = target instanceof Element && !!closest(target, '.api-sidebar');
        this.logEvent('beforeClose', 'event is called');
    }

    public onIconChange(args: { value: string }): void {
        this.update({
            iconCss: args.value === 'Heart' ? 'e-icons e-api-heart' :
                args.value === 'Star' ? 'e-icons e-api-star' :
                    'e-icons e-emoji'
        });
    }

    public onSizeChange(property: string, args: { value: number }): void {
        const properties: { [key: string]: string } = {};
        properties[property] = args.value == null ? 'auto' : args.value + 'px';
        this.update(properties as Partial<EmojiPickerModel>);
    }

    // Picker methods
    public callMethod(method: string): void {
        if (this.destroyed) {
            return;
        }
        this.logEvent(method, 'action is called');
        switch (method) {
        case 'show':
            this.picker.show();
            break;
        case 'hide':
            this.picker.hide();
            break;
        case 'toggle':
            this.picker.toggle();
            break;
        case 'focusIn':
            this.picker.focusIn();
            break;
        }
        this.logEvent(method, 'action is completed');
    }

    // Destroy and recreate
    public toggleLifecycle(): void {
        if (this.destroyed) {
            this.destroyed = false;
            this.logEvent('create', 'action is completed');
        } else {
            this.logEvent('destroy', 'action is called');
            this.picker.destroy();
            this.destroyed = true;
            this.logEvent('destroy', 'action is completed');
        }
    }
}
