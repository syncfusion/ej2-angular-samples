import { Component, HostListener, Inject, ViewChild, ViewEncapsulation } from '@angular/core';
import { DisplayMode, FileMenuEventArgs, FileMenuSettingsModel, GallerySelectEventArgs, ItemOrientation, RibbonGroupButtonSelection, RibbonItemSize, RibbonItemType, RibbonOverflowPriority, RibbonTabModel } from '@syncfusion/ej2-ribbon';
import { MenuItemModel } from '@syncfusion/ej2-navigations';
import { SelectEventArgs as SelectListEventArgs } from '@syncfusion/ej2-lists';
import { ListViewAllModule } from '@syncfusion/ej2-angular-lists';
import { RibbonAllModule, RibbonComponent } from '@syncfusion/ej2-angular-ribbon';
import { SliderAllModule, SliderChangeEventArgs, SliderComponent } from '@syncfusion/ej2-angular-inputs';
import { ToastAllModule, ToastComponent } from '@syncfusion/ej2-angular-notifications';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

const priorityTooltip = (title: string, priority: string) => ({
  title,
  content: 'overflowPriority: ' + priority
});

@Component({
  selector: 'control-content',
  templateUrl: 'overflow-priority.html',
  styleUrls: ['overflow-priority.component.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [RibbonAllModule, SliderAllModule, ToastAllModule, ListViewAllModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class RibbonOverflowPriorityComponent {
  @ViewChild('ribbon') public ribbon!: RibbonComponent;
  @ViewChild('slider') public slider!: SliderComponent;
  @ViewChild('toast') public toast!: ToastComponent;

  constructor(@Inject('sourceFiles') private sourceFiles: any) {
    sourceFiles.files = ['overflow-priority.component.css'];
  }

  public fontStyle: string[] = ['Algerian', 'Arial', 'Calibri', 'Cambria', 'Cambria Math', 'Candara', 'Courier New', 'Georgia', 'Impact', 'Segoe Print', 'Segoe Script', 'Segoe UI', 'Symbol', 'Times New Roman', 'Verdana', 'Windings'];
  public fontSize: string[] = ['8', '9', '10', '11', '12', '14', '16', '18', '20', '22', '24', '26', '28', '36', '48', '72', '96'];
  public pictureList: string[] = ['This Device', 'Stock Images', 'Online Images'];

  public fileOptions: MenuItemModel[] = [
    { text: 'New', iconCss: 'e-icons e-file-new' },
    { text: 'Open', iconCss: 'e-icons e-folder-open' },
    { text: 'Rename', iconCss: 'e-icons e-rename' },
    {
      text: 'Save as',
      iconCss: 'e-icons e-save',
      items: [
        { text: 'Microsoft Word (.docx)', iconCss: 'e-icons e-export-word-1', id: 'word' },
        { text: 'Microsoft Word 97-2003(.doc)', iconCss: 'e-icons e-export-word-1', id: 'word97' },
        { text: 'Download as PDF', iconCss: 'e-icons e-export-pdf', id: 'pdf' }
      ]
    }
  ];

  public fileSettings: FileMenuSettingsModel = {
    menuItems: this.fileOptions,
    visible: true,
    select: (args: FileMenuEventArgs) => {
      if (args.item.id === 'word' || args.item.id === 'word97' || args.item.id === 'pdf') {
        this.updateContent('File -> Save as -> ' + args.item.text);
      } else {
        this.updateContent('File -> ' + args.item.text);
      }
    }
  };

  public tabs: RibbonTabModel[] = [{
    header: 'Home',
    groups: [{
      id: 'history',
      header: 'Undo',
      groupIconCss: 'e-icons e-undo',
      isCollapsible: false,
      enableGroupOverflow: false,
      overflowHeader: 'Undo',
      collections: [{
        items: [{
          type: RibbonItemType.Button,
          id: 'undo-classic',
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Undo', 'Critical'),
          buttonSettings: {
            content: 'Undo',
            iconCss: 'e-icons e-undo',
            clicked: () => { this.updateContent('Undo'); }
          }
        }, {
          type: RibbonItemType.SplitButton,
          id: 'undo-simplified',
          displayOptions: DisplayMode.Simplified | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Undo', 'Critical'),
          splitButtonSettings: {
            content: 'Undo',
            iconCss: 'e-icons e-undo',
            items: [
              { text: 'Undo', iconCss: 'e-icons e-undo' },
              { text: 'Redo', iconCss: 'e-icons e-redo' }
            ],
            select: (args) => { this.updateContent(args.item.text); },
            click: () => { this.updateContent('Undo'); }
          }
        }, {
          type: RibbonItemType.Button,
          id: 'redo-classic',
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Redo', 'Critical'),
          buttonSettings: {
            content: 'Redo',
            iconCss: 'e-icons e-redo',
            clicked: () => { this.updateContent('Redo'); }
          }
        }]
      }]
    }, {
      id: 'clipboard',
      header: 'Clipboard',
      groupIconCss: 'e-icons e-paste',
      isCollapsible: false,
      enableGroupOverflow: true,
      overflowHeader: 'Clipboard',
      collections: [{
        items: [{
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Large,
          disabled: true,
          id: 'pastebtn',
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: { title: 'Paste', content: 'overflowPriority: Low' },
          splitButtonSettings: {
            content: 'Paste',
            iconCss: 'e-icons e-paste',
            items: [{ text: 'Keep Source Format' }, { text: 'Merge Format' }, { text: 'Keep Text Only' }],
            select: (args) => { this.updateContent('Paste -> ' + args.item.text); },
            click: () => { this.updateContent('Paste'); }
          }
        }]
      }, {
        items: [{
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small | RibbonItemSize.Medium,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: { title: 'Cut', content: 'overflowPriority: Critical' },
          buttonSettings: {
            content: 'Cut',
            iconCss: 'e-icons e-cut',
            clicked: () => { this.updateContent('Cut'); this.enablePaste(); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small | RibbonItemSize.Medium,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: { title: 'Copy', content: 'overflowPriority: Medium' },
          buttonSettings: {
            content: 'Copy',
            iconCss: 'e-icons e-copy',
            clicked: () => { this.updateContent('Copy'); this.enablePaste(); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small | RibbonItemSize.Medium,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: { title: 'Format Painter', content: 'overflowPriority: OverflowFirst' },
          buttonSettings: {
            content: 'Format Painter',
            iconCss: 'e-icons e-format-painter',
            clicked: () => { this.updateContent('Format Painter'); }
          }
        }]
      }]
    }, {
      id: 'font',
      header: 'Font',
      orientation: ItemOrientation.Row,
      groupIconCss: 'e-icons e-bold',
      isCollapsible: true,
      enableGroupOverflow: true,
      overflowHeader: 'More Font Options',
      cssClass: 'font-group',
      collections: [{
        items: [{
          type: RibbonItemType.ComboBox,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: { title: 'Font Style', content: 'overflowPriority: Low' },
          comboBoxSettings: {
            dataSource: this.fontStyle,
            label: 'Font Style',
            index: 2,
            allowFiltering: true,
            width: '115px',
            popupWidth: '150px',
            change: (args) => {
              if (args.itemData) {
                this.updateContent('Font Style -> ' + args.itemData.text);
              }
            }
          }
        }, {
          type: RibbonItemType.ComboBox,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: { title: 'Font Size', content: 'overflowPriority: Medium' },
          comboBoxSettings: {
            dataSource: this.fontSize,
            label: 'Font Size',
            index: 4,
            width: '65px',
            popupWidth: '85px',
            allowFiltering: true,
            change: (args) => {
              if (args.itemData) {
                this.updateContent('Font Size -> ' + args.itemData.text);
              }
            }
          }
        },  {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions:DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Grow Font', 'Medium'),
          buttonSettings: {
            content: 'Grow Font',
            iconCss: 'e-icons e-arrow-up',
            clicked: () => { this.updateContent('Grow Font'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Shrink Font', 'Medium'),
          buttonSettings: {
            content: 'Shrink Font',
            iconCss: 'e-icons e-arrow-down',
            clicked: () => { this.updateContent('Shrink Font'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions:  DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: priorityTooltip('Clear All Formatting', 'Low'),
          buttonSettings: {
            content: 'Clear All Formatting',
            iconCss: 'e-icons e-clear-format',
            clicked: () => { this.updateContent('Clear All Formatting'); }
          }
        }]
      }, {
        items: [{
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Bold', 'Critical'),
          buttonSettings: {
            content: 'Bold',
            iconCss: 'e-icons e-bold',
            isToggle: true,
            clicked: () => { this.updateContent('Bold'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Italic', 'Critical'),
          buttonSettings: {
            content: 'Italic',
            iconCss: 'e-icons e-italic',
            isToggle: true,
            clicked: () => { this.updateContent('Italic'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Underline', 'Critical'),
          buttonSettings: {
            content: 'Underline',
            iconCss: 'e-icons e-underline',
            isToggle: true,
            clicked: () => { this.updateContent('Underline'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Strikethrough', 'OverflowFirst'),
          buttonSettings: {
            content: 'Strikethrough',
            iconCss: 'e-icons e-strikethrough',
            isToggle: true,
            clicked: () => { this.updateContent('Strikethrough'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Subscript', 'OverflowFirst'),
          buttonSettings: {
            content: 'Subscript',
            iconCss: 'e-icons e-subscript',
            isToggle: true,
            clicked: () => { this.updateContent('Subscript'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Superscript', 'OverflowFirst'),
          buttonSettings: {
            content: 'Superscript',
            iconCss: 'e-icons e-superscript',
            isToggle: true,
            clicked: () => { this.updateContent('Superscript'); }
          }
        }, {
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Change Case', 'OverflowFirst'),
          dropDownSettings: {
            content: 'Change Case',
            iconCss: 'e-icons e-change-case',
            items: [
              { text: 'Sentence case' },
              { text: 'lowercase' },
              { text: 'UPPERCASE' },
              { text: 'Capitalize Each Word' },
              { text: 'tOGGLE cASE' }
            ],
            select: (args) => { this.updateContent('Change Case -> ' + args.item.text); }
          }
        }, {
          type: RibbonItemType.ColorPicker,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Text Highlight Color', 'Medium'),
          colorPickerSettings: {
            label: 'Text Highlight Color',
            value: '#ffff00',
            change: (args) => { this.updateContent(args.currentValue.hex + ' highlight color'); }
          }
        }]
      }]
    }, {
      id: 'paragraph',
      header: 'Paragraph',
      orientation: ItemOrientation.Row,
      enableGroupOverflow: true,
      isCollapsible: true,
      overflowHeader: 'More Paragraph Options',
      groupIconCss: 'e-icons e-align-center',
      collections: [{
        items: [{
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Bullets', 'High'),
          splitButtonSettings: {
            content: 'Bullets',
            iconCss: 'e-icons e-list-unordered',
            items: [{ text: 'Bullets' }, { text: 'Change List Level' }, { text: 'None' }],
            select: (args) => { this.updateContent('Bullets -> ' + args.item.text); },
            click: () => { this.updateContent('Bullets'); }
          }
        }, {
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Numbering', 'High'),
          splitButtonSettings: {
            content: 'Numbering',
            iconCss: 'e-icons e-list-ordered',
            items: [{ text: 'Numbering' }, { text: 'Change List Level' }, { text: 'None' }],
            select: (args) => { this.updateContent('Numbering -> ' + args.item.text); },
            click: () => { this.updateContent('Numbering'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Multilevel List', 'Medium'),
          buttonSettings: {
            content: 'Multilevel List',
            iconCss: 'e-icons e-number-formatting',
            clicked: () => { this.updateContent('Multilevel List'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Checklist', 'Medium'),
          buttonSettings: {
            content: 'Checklist',
            iconCss: 'e-icons e-checklist',
            clicked: () => { this.updateContent('Checklist'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: { title: 'Decrease Indent', content: 'overflowPriority: Medium' },
          buttonSettings: {
            iconCss: 'e-icons e-decrease-indent',
            content: 'Decrease Indent',
            clicked: () => { this.updateContent('Decrease Indent'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: { title: 'Increase Indent', content: 'overflowPriority: High' },
          buttonSettings: {
            iconCss: 'e-icons e-increase-indent',
            content: 'Increase Indent',
            clicked: () => { this.updateContent('Increase Indent'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: { title: 'Paragraph Mark', content: 'overflowPriority: OverflowFirst' },
          buttonSettings: {
            iconCss: 'e-icons e-paragraph',
            content: 'Show/Hide ¶',
            clicked: () => { this.updateContent('Paragraph Mark'); }
          }
        }, {
          type: RibbonItemType.ColorPicker,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Paragraph Shading', 'High'),
          colorPickerSettings: {
            label: 'Paragraph Shading',
            value: '#00b0f0',
            change: (args) => { this.updateContent(args.currentValue.hex + ' paragraph shading'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Paragraph Options', 'OverflowFirst'),
          buttonSettings: {
            content: 'Paragraph Options',
            iconCss: 'e-icons e-paragraph',
            clicked: () => { this.updateContent('Paragraph Options'); }
          }
        }]
      }, {
        items: [{
          type: RibbonItemType.GroupButton,
          allowedSizes: RibbonItemSize.Small,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: { title: 'Alignment', content: 'overflowPriority: Critical' },
          groupButtonSettings: {
            selection: RibbonGroupButtonSelection.Single,
            header: 'Alignment',
            items: [{
              iconCss: 'e-icons e-align-left',
              content: 'Align Left',
              ribbonTooltipSettings: priorityTooltip('Align Left', 'Critical'),
              selected: true,
              click: () => { this.updateContent('Align Left'); }
            },
            {
              iconCss: 'e-icons e-align-center',
              content: 'Align Center',
              ribbonTooltipSettings: priorityTooltip('Align Center', 'Critical'),
              click: () => { this.updateContent('Align Center'); }
            },
            {
              iconCss: 'e-icons e-align-right',
              content: 'Align Right',
              ribbonTooltipSettings: priorityTooltip('Align Right', 'Critical'),
              click: () => { this.updateContent('Align Right'); }
            },
            {
              iconCss: 'e-icons e-justify',
              content: 'Justify',
              ribbonTooltipSettings: priorityTooltip('Justify', 'Critical'),
              click: () => { this.updateContent('Justify'); }
            }]
          }
        }, {
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Line Spacing', 'Medium'),
          dropDownSettings: {
            content: 'Line Spacing',
            iconCss: 'e-icons e-line-spacing',
            items: [{ text: '1.0' }, { text: '1.15' }, { text: '1.5' }, { text: '2.0' }, { text: '2.5' }, { text: '3.0' }],
            select: (args) => { this.updateContent('Line Spacing -> ' + args.item.text); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: priorityTooltip('Left-to-Right Text Direction', 'Low'),
          buttonSettings: {
            content: 'Left-to-Right Text Direction',
            iconCss: 'e-icons e-increase-indent',
            clicked: () => { this.updateContent('Left-to-Right Text Direction'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: priorityTooltip('Right-to-Left Text Direction', 'Low'),
          buttonSettings: {
            content: 'Right-to-Left Text Direction',
            iconCss: 'e-icons e-increase-indent-rtl',
            clicked: () => { this.updateContent('Right-to-Left Text Direction'); }
          }
        }, {
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Special Indent', 'Medium'),
          dropDownSettings: {
            content: 'Special Indent',
            iconCss: 'e-icons e-increase-indent',
            items: [{ text: 'None' }, { text: 'First Line' }, { text: 'Hanging' }],
            select: (args) => { this.updateContent('Special Indent -> ' + args.item.text); }
          }
        }, {
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Small,
          displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Borders', 'High'),
          splitButtonSettings: {
            content: 'Borders',
            iconCss: 'e-icons e-border-all',
            items: [{ text: 'Bottom Border' }, { text: 'Top Border' }, { text: 'Left Border' }, { text: 'Right Border' }, { text: 'No Border' }, { text: 'All Borders' }],
            select: (args) => { this.updateContent('Borders -> ' + args.item.text); },
            click: () => { this.updateContent('Borders'); }
          }
        }]
      }]
    }, {
      id: 'styles',
      header: 'Styles',
      keyTip: 'L',
      groupIconCss: 'e-icons e-style',
      enableGroupOverflow: false,
      overflowHeader: 'Styles',
      orientation: ItemOrientation.Row,
      collections: [{
        items: [{
          type: RibbonItemType.Gallery,
          id: 'overflowPriority-style-gallery',
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Styles', 'High'),
          gallerySettings: {
            groups: [{
              header: 'Styles',
              items: [
                { content: 'Normal' },
                { content: 'No Spacing' },
                { content: 'Heading 1' },
                { content: 'Heading 2' },
                { content: 'Heading 3' },
                { content: 'Title' },
                { content: 'Subtitle' },
                { content: 'Quote' }
              ]
            }],
            itemCount: 3,
            popupWidth: '260px',
            popupHeight: '224px',
            select: (args: GallerySelectEventArgs) => { this.updateContent('Style -> ' + args.currentItem.content); }
          }
        }]
      }]
    }, {
      id: 'editing',
      header: 'Editing',
      groupIconCss: 'e-icons e-edit',
      orientation: ItemOrientation.Column,
      collections: [{
        items: [{
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Medium,
          displayOptions: DisplayMode.Simplified | DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: { title: 'Find', content: 'overflowPriority: Critical' },
          dropDownSettings: {
            content: 'Find',
            iconCss: 'e-icons e-search',
            items: [
              { text: 'Find', iconCss: 'e-icons e-search' },
              { text: 'Replace', iconCss: 'e-icons e-replace' },
              { text: 'Select', iconCss: 'e-icons e-mouse-pointer' }
            ],
            select: (args) => { this.updateContent(args.item.text); }
          }
        }]
      }, {
        items: [{
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Medium,
          displayOptions: DisplayMode.Classic,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: { title: 'Find', content: 'overflowPriority: Critical' },
          splitButtonSettings: {
            content: 'Find',
            iconCss: 'e-icons e-search',
            items: [{ text: 'Find', iconCss: 'e-icons e-search' },
            { text: 'Advanced Find', iconCss: 'e-icons e-search' },
            { text: 'Go to', iconCss: 'e-icons e-arrow-right' }],
            select: (args) => { this.updateContent('Find -> ' + args.item.text); },
            click: () => { this.updateContent('Find'); }
          }
        }, {
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Medium,
          displayOptions: DisplayMode.Classic,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: { title: 'Replace', content: 'overflowPriority: Medium' },
          buttonSettings: {
            content: 'Replace',
            iconCss: 'e-icons e-replace',
            clicked: () => { this.updateContent('Replace'); }
          }
        }, {
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Medium,
          displayOptions: DisplayMode.Classic,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: { title: 'Select', content: 'overflowPriority: Low' },
          splitButtonSettings: {
            content: 'Select',
            iconCss: 'e-icons e-mouse-pointer',
            items: [{ text: 'Select All' },
            { text: 'Select Objects' }],
            select: (args) => { this.updateContent('Select -> ' + args.item.text); },
            click: () => { this.updateContent('Select'); }
          }
        }]
      }]
    }, {
      header: 'Voice',
      isCollapsible: false,
      groupIconCss: 'e-icons e-microphone',
      collections: [{
        items: [{
          type: RibbonItemType.SplitButton,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Dictate', 'Medium'),
          splitButtonSettings: {
            content: 'Dictate',
            iconCss: 'e-icons e-microphone',
            items: [{ text: 'Chinese' }, { text: 'English' }, { text: 'German' }, { text: 'French' }],
            select: (args) => { this.updateContent('Dictate -> ' + args.item.text); },
            click: () => { this.updateContent('Dictate'); }
          }
        }]
      }]
    }, {
      header: 'Proofing',
      isCollapsible: false,
      groupIconCss: 'e-icons e-edit',
      enableGroupOverflow: false,
      overflowHeader: 'Proofing',
      collections: [{
        items: [{
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Editor', 'OverflowFirst'),
          buttonSettings: {
            content: 'Editor',
            iconCss: 'e-icons e-edit',
            clicked: () => { this.updateContent('Editor'); }
          }
        }]
      }]
    }, {
      header: 'Add-ins',
      isCollapsible: false,
      groupIconCss: 'e-icons e-grid-view',
      enableGroupOverflow: false,
      overflowHeader: 'Add-ins',
      collections: [{
        items: [{
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Add-ins', 'OverflowFirst'),
          dropDownSettings: {
            content: 'Add-ins',
            iconCss: 'e-icons e-grid-view',
            items: [{ text: 'Get Add-ins' }, { text: 'My Add-ins' }],
            select: (args) => { this.updateContent('Add-ins -> ' + args.item.text); }
          }
        }]
      }]
    }]
  }, {
    header: 'Insert',
    groups: [{
      header: 'Tables',
      isCollapsible: false,
      collections: [{
        items: [{
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Table', 'Critical'),
          dropDownSettings: {
            content: 'Table',
            iconCss: 'e-icons e-table',
            items: [
              { text: 'Insert Table' }, { text: 'Draw Table' },
              { text: 'Convert Table' }, { text: 'Excel SpreadSheet' }
            ],
            select: (args) => { this.updateContent('Table -> ' + args.item.text); }
          }
        }]
      }]
    }, {
      id: 'illustration',
      header: 'Illustrations',
      showLauncherIcon: true,
      orientation: ItemOrientation.Row,
      enableGroupOverflow: true,
      overflowHeader: 'Illustrations',
      groupIconCss: 'e-icons e-image',
      collections: [{
        items: [{
          type: RibbonItemType.DropDown,
          id: 'overflowPriority-pictureddl',
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Pictures', 'Critical'),
          dropDownSettings: {
            content: 'Pictures',
            iconCss: 'e-icons e-image',
            target: '#overflowPriority-pictureList'
          }
        }, {
          type: RibbonItemType.DropDown,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Shapes', 'High'),
          dropDownSettings: {
            iconCss: 'e-icons e-shapes',
            content: 'Shapes',
            items: [{ text: 'Lines' }, { text: 'Rectangles' }, { text: 'Basic Arrows' }, { text: 'Basic Shapes' }, { text: 'FlowChart' }],
            select: (args) => { this.updateContent('Shapes -> ' + args.item.text); }
          }
        }, {
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('3D Models', 'High'),
          buttonSettings: {
            content: '3D Models',
            iconCss: 'e-icons e-image',
            clicked: () => { this.updateContent('3D Models'); }
          }
        }, {
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('SmartArt', 'Medium'),
          buttonSettings: {
            content: 'SmartArt',
            iconCss: 'e-icons e-insert-hierarchy-charts',
            clicked: () => { this.updateContent('SmartArt'); }
          }
        }, {
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: priorityTooltip('Chart', 'Low'),
          buttonSettings: {
            content: 'Chart',
            iconCss: 'e-icons e-chart',
            clicked: () => { this.updateContent('Chart'); }
          }
        }, {
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Screenshot', 'OverflowFirst'),
          buttonSettings: {
            content: 'Screenshot',
            iconCss: 'e-icons e-full-screen',
            clicked: () => { this.updateContent('Screenshot'); }
          }
        }]
      }]
    }, {
      id: 'header_footer',
      header: 'Header & Footer',
      showLauncherIcon: true,
      orientation: ItemOrientation.Column,
      groupIconCss: 'e-icons e-table',
      collections: [{
        items: [{
          type: RibbonItemType.DropDown,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Header', 'High'),
          dropDownSettings: {
            content: 'Header',
            iconCss: 'e-icons e-header',
            items: [{ text: 'Insert Header' }, { text: 'Edit Header' }, { text: 'Remove Header' }],
            select: (args) => { this.updateContent('Header -> ' + args.item.text); }
          }
        }, {
          type: RibbonItemType.DropDown,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Footer', 'Medium'),
          dropDownSettings: {
            content: 'Footer',
            iconCss: 'e-icons e-footer',
            items: [{ text: 'Insert Footer' }, { text: 'Edit Footer' }, { text: 'Remove Footer' }],
            select: (args) => { this.updateContent('Footer -> ' + args.item.text); }
          }
        }, {
          type: RibbonItemType.DropDown,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Page Number', 'Critical'),
          dropDownSettings: {
            content: 'Page Number',
            iconCss: 'e-icons e-page-numbering',
            items: [{ text: 'Insert Top of page' }, { text: 'Insert Bottom of page' }, { text: 'Format Page Number' }, { text: 'Remove Page Number' }],
            select: (args) => { this.updateContent('Page Number -> ' + args.item.text); }
          }
        }]
      }]
    }, {
      header: 'Comments',
      isCollapsible: false,
      collections: [{
        items: [{
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('New Comment', 'High'),
          buttonSettings: {
            iconCss: 'e-icons e-comment-add',
            content: 'New Comment',
            clicked: () => { this.updateContent('New Comment'); }
          }
        }]
      }]
    }, {
      header: 'Links',
      groupIconCss: 'e-icons e-link',
      isCollapsible: false,
      collections: [{
        items: [{
          type: RibbonItemType.DropDown,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: priorityTooltip('Link', 'Low'),
          dropDownSettings: {
            content: 'Link',
            iconCss: 'e-icons e-link',
            items: [{ text: 'Insert Link', iconCss: 'e-icons e-link' },
            { text: 'Recent Links', iconCss: 'e-icons e-clock' },
            { text: 'Bookmarks', iconCss: 'e-icons e-bookmark' }],
            select: (args) => { this.updateContent('Link -> ' + args.item.text); }
          }
        }]
      }]
    }]
  }, {
    header: 'View',
    groups: [{
      header: 'Views',
      orientation: ItemOrientation.Row,
      groupIconCss: 'e-icons e-print',
      collections: [{
        items: [{
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Read Mode', 'Critical'),
          buttonSettings: {
            iconCss: 'e-icons e-reading-view',
            content: 'Read Mode',
            clicked: () => { this.updateContent('Read Mode'); }
          }
        }, {
          type: RibbonItemType.Button,
          displayOptions: DisplayMode.Auto,
          overflowPriority: RibbonOverflowPriority.Critical,
          ribbonTooltipSettings: priorityTooltip('Print Layout', 'Critical'),
          buttonSettings: {
            iconCss: 'e-print e-icons',
            content: 'Print Layout',
            clicked: () => { this.updateContent('Print Layout'); }
          }
        }, {
          type: RibbonItemType.Button,
          displayOptions: DisplayMode.Overflow,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Web Layout', 'OverflowFirst'),
          buttonSettings: {
            iconCss: 'e-icons e-web-layout',
            content: 'Web Layout',
            clicked: () => { this.updateContent('Web Layout'); }
          }
        }]
      }]
    }, {
      header: 'Zoom',
      orientation: ItemOrientation.Row,
      groupIconCss: 'e-icons e-zoom-to-fit',
      collections: [{
        items: [{
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Zoom In', 'High'),
          buttonSettings: {
            iconCss: 'e-icons e-zoom-in',
            content: 'Zoom In',
            clicked: () => { this.updateContent('Zoom In'); }
          }
        }, {
          type: RibbonItemType.Button,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Zoom Out', 'High'),
          buttonSettings: {
            iconCss: 'e-icons e-zoom-out',
            content: 'Zoom Out',
            clicked: () => { this.updateContent('Zoom Out'); }
          }
        }]
      }]
    }, {
      header: 'Show',
      isCollapsible: false,
      collections: [{
        items: [{
          type: RibbonItemType.CheckBox,
          overflowPriority: RibbonOverflowPriority.High,
          ribbonTooltipSettings: priorityTooltip('Ruler', 'High'),
          checkBoxSettings: {
            label: 'Ruler',
            checked: false,
            change: () => { this.updateContent('Ruler'); }
          }
        }, {
          type: RibbonItemType.CheckBox,
          overflowPriority: RibbonOverflowPriority.Medium,
          ribbonTooltipSettings: priorityTooltip('Gridlines', 'Medium'),
          checkBoxSettings: {
            label: 'Gridlines',
            checked: false,
            change: () => { this.updateContent('Gridlines'); }
          }
        }, {
          type: RibbonItemType.CheckBox,
          overflowPriority: RibbonOverflowPriority.Low,
          ribbonTooltipSettings: priorityTooltip('Navigation Pane', 'Low'),
          checkBoxSettings: {
            label: 'Navigation Pane',
            checked: true,
            change: () => { this.updateContent('Navigation Pane'); }
          }
        }]
      }]
    }, {
      header: 'Dark Mode',
      isCollapsible: false,
      collections: [{
        items: [{
          type: RibbonItemType.Button,
          allowedSizes: RibbonItemSize.Large,
          overflowPriority: RibbonOverflowPriority.OverflowFirst,
          ribbonTooltipSettings: priorityTooltip('Dark Mode', 'OverflowFirst'),
          buttonSettings: {
            iconCss: 'e-icons e-contrast',
            content: 'Dark Mode',
            clicked: () => { this.updateContent('Dark Mode'); }
          }
        }]
      }]
    }]
  }];
  public position = { X: 'Right' };
  public animation = { show: { effect: 'FadeIn' }, hide: { effect: 'FadeOut' } };
  private isPasteDisabled: boolean = true;
  private isRibbonReady = false;

  public onCreated(): void {
    const container = document.getElementById('overflowPriority-ribbonContainer');
    if (container) {
      this.slider.max = container.offsetWidth;
      this.slider.value = container.offsetWidth;
      this.slider.min = 350;
    }
  }

  public onRibbonCreated(): void {
    this.isRibbonReady = true;
    this.ribbon.refreshLayout();
  }

  public onChange(args: SliderChangeEventArgs): void {
    const container = document.getElementById('overflowPriority-ribbonContainer');
    if (container) {
      container.style.width = args.value + 'px';
    }
    if (this.isRibbonReady) {
      this.ribbon.refreshLayout();
    }
  }

  @HostListener('window:resize')
  public onResize(): void {
    const container = document.getElementById('overflowPriority-ribbonContainer');
    if (container) {
      container.style.width = '100%';
      this.slider.max = container.offsetWidth;
      this.slider.value = container.offsetWidth;
    }
    if (this.isRibbonReady) {
      this.ribbon.refreshLayout();
    }
  }

  public listItem(args: SelectListEventArgs): void {
    this.updateContent('Pictures -> ' + args.text);
  }

  public enablePaste(): void {
    if (this.isPasteDisabled) {
      this.ribbon.enableItem('pastebtn');
      this.isPasteDisabled = false;
    }
  }

  public updateContent(message: string): void {
    this.toast.show({ content: 'Last clicked item is ' + message });
  }
}
