import { Component, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, importExportExtension, markdownExtension, sourceCodeExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'control-content',
    templateUrl: 'markdown-import-export.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class MarkdownImportExportComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public valueFormat: 'html' | 'markdown' = 'markdown';

    public value: string =
        '### Software Development Guidelines\n\n' +
        'This document outlines essential guidelines for building reliable, maintainable, and scalable software applications. Following these practices helps development teams maintain code quality and improve collaboration.\n\n' +
        '#### 1. Coding Standards\n\n' +
        'Writing **clean and consistent code** is essential for long-term maintainability. Developers should follow established coding conventions and use *meaningful names* for variables, functions, and components.\n\n' +
        '- Follow consistent naming conventions throughout the project.\n' +
        '- Write modular and reusable components.\n' +
        '- Keep functions focused on a single responsibility.\n' +
        '- Document complex logic with meaningful comments.\n\n' +
        '#### 2. Development Workflow\n\n' +
        'A structured development workflow helps teams deliver features efficiently while maintaining application stability.\n\n' +
        '1. Analyze the requirements and define the implementation approach.\n' +
        '2. Create a dedicated branch for the feature or bug fix.\n' +
        '3. Implement the changes following project coding standards.\n' +
        '4. Write unit tests and verify the functionality.\n' +
        '5. Submit the changes for code review before merging.\n\n' +
        '#### 3. Code Examples\n\n' +
        'Use `const` and `let` appropriately when declaring variables in JavaScript.\n\n' +
        '```javascript\n' +
        'function greetUser(name) {\n' +
        '    return `Hello, ${name}!`;\n' +
        '}\n\n' +
        'console.log(greetUser("Developer"));\n' +
        '```\n\n' +
        '#### 4. Testing and Quality Assurance\n\n' +
        'Testing is an important part of the development lifecycle. Developers should validate functionality, handle edge cases, and ensure that existing features continue to work as expected.\n\n' +
        '- **Unit Testing:** Verify individual functions and components.\n' +
        '- **Integration Testing:** Ensure different modules work together correctly.\n' +
        '- **Code Review:** Identify potential issues and improve code quality.\n\n' +
        '#### 5. Additional Resources\n\n' +
        'For more information about JavaScript development practices, refer to the [MDN JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript).\n\n' +
        '*Consistent development practices contribute to better software quality, improved collaboration, and easier maintenance.*';

    public tools: ToolbarSettingsModel = {
        items: ['Undo', 'Redo', 'ImportMarkdown', 'ExportMarkdown', '|', 'Bold', 'Italic', 'Strikethrough', '|', 'Link', 'Image', 'Table', 'CodeBlock', '|', 'Formats', '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'SourceCode']
    };

    public importExportSettings: any = {
        exportMarkdown: { fileName: 'rich-text-editor-ui.md' }
    };

    /**
     * Extensions loaded by the Rich Text Editor UI.
     */
    public extensions = [basicExtension, importExportExtension, markdownExtension, sourceCodeExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension];
}
