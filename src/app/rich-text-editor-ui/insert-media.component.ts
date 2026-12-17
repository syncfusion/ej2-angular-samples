import { Component } from '@angular/core';
import { RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, alignmentExtension, imageExtension, audioExtension, videoExtension, sourceCodeExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

const hostUrl: string = 'https://services.syncfusion.com/angular/production/';

@Component({
    selector: 'control-content',
    templateUrl: 'insert-media.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class InsertMediaComponent {
    public value: string =
        '<p>Rich Text Editor allows inserting video and audio from online sources and the local computers where you want to insert a video and audio into your content.</p>' +
        '<p><b>Get started with Quick Toolbar to click on a video</b></p>' +
        '<p>Using the quick toolbar, users can replace, align, display, dimension, and delete the selected video.</p>' +
        '<p><video controls style="width: 30%;"><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Ocean-Waves.mp4" type="video/mp4" /></video></p>' +
        '<p><b>Get started with Quick Toolbar to click on an audio</b></p>' +
        '<p>Using the quick toolbar, users can replace, display, and delete the selected audio.</p>' +
        '<p><audio controls><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Audio.wav" type="audio/mp3" /></audio></p>' +
        '<p><b>Get started with Quick Toolbar to click on an image</b></p>' +
        '<p>Using the quick toolbar, users can replace, align, display, dimension, and delete the selected image.</p>' +
        '<p><img src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Portrait.png" alt="Portrait" style="width: 300px; height: 300px;" /></p>';

    public tools: ToolbarSettingsModel = {
        items: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignment', 'Quote', 'NumberFormatList', 'BulletFormatList', '|', 'Link', 'Image', 'Audio', 'Video', '|', 'SourceCode', 'Undo', 'Redo']
    };

    public videoSettings: any = {
        uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
        videoUrl: hostUrl + 'RichTextEditor/'
    };

    public audioSettings: any = {
        uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
        audioUrl: hostUrl + 'RichTextEditor/'
    };

    public extensions = [basicExtension, alignmentExtension, imageExtension, audioExtension, videoExtension, sourceCodeExtension];
}
