import { Component, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, importExportExtension, sourceCodeExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

const hostUrl: string = 'https://services.syncfusion.com/angular/production/';

@Component({
    selector: 'control-content',
    templateUrl: 'word-import-export.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class WordImportExportComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public valueFormat: 'html' | 'markdown' = 'html';

    public value: string =
        '<h3 style="text-align: center;">Software Development Project Proposal</h3>' +
        '<p><strong>Project:</strong> Customer Management Portal<br>' +
        '<strong>Prepared By:</strong> Development Team<br>' +
        '<strong>Department:</strong> Software Engineering</p>' +
        '<h4>1. Project Overview</h4>' +
        '<p>This proposal outlines the development of a centralized Customer Management Portal designed to simplify customer information management, improve team collaboration, and streamline daily business operations.</p>' +
        '<h4>2. Project Objectives</h4>' +
        '<ul>' +
        '<li>Develop a user-friendly interface for managing customer records.</li>' +
        '<li>Implement secure authentication and role-based access control.</li>' +
        '<li>Provide reporting and analytics capabilities.</li>' +
        '<li>Ensure responsive design across desktop and mobile devices.</li>' +
        '</ul>' +
        '<h4>3. Project Timeline</h4>' +
        '<table style="width: 100%; border-collapse: collapse;" border="1">' +
        '<tbody>' +
        '<tr><th>Phase</th><th>Activity</th><th>Duration</th></tr>' +
        '<tr><td>Phase 1</td><td>Requirement Analysis</td><td>2 Weeks</td></tr>' +
        '<tr><td>Phase 2</td><td>UI/UX Design</td><td>3 Weeks</td></tr>' +
        '<tr><td>Phase 3</td><td>Development</td><td>6 Weeks</td></tr>' +
        '<tr><td>Phase 4</td><td>Testing and Deployment</td><td>3 Weeks</td></tr>' +
        '</tbody>' +
        '</table>' +
        '<h4>4. Expected Deliverables</h4>' +
        '<ol>' +
        '<li>Fully functional customer management application.</li>' +
        '<li>Technical documentation and user guides.</li>' +
        '<li>Test reports and deployment instructions.</li>' +
        '</ol>' +
        '<h4>5. Conclusion</h4>' +
        '<p>The proposed solution will improve operational efficiency, enhance data accessibility, and provide a scalable foundation for future business requirements.</p>' +
        '<p><strong>Prepared by:</strong><br>Software Development Team<br>Technology Solutions</p>';

    public tools: ToolbarSettingsModel = {
        items: ['Undo', 'Redo', 'ImportWord', 'ExportWord', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor', '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'SourceCode']
    };

    public importExportSettings: any = {
        importWord: { serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord' },
        exportWord: { serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx', fileName: 'rich-text-editor-ui.docx' }
    };

    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [basicExtension, importExportExtension, sourceCodeExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, checklistExtension];
}
