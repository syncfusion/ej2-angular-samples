import { Component } from '@angular/core';
import { RichTextEditorUIModule, ToolbarSettingsModel, basicExtension, aiAssistExtension, markdownExtension, linkExtension, imageExtension, tableExtension } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { getUserID, AI_SERVICE_URL } from '../common/ai-service';

function createBackendProvider(): any {
    let activeAbortController: AbortController | null = null;
    return {
        start: (request: any, handlers: any) => {
            const controller: AbortController = new AbortController();
            if (activeAbortController) {
                activeAbortController.abort();
            }
            activeAbortController = controller;
            let eventId: number = 0;
            const emitEvent = (event: string, data: Record<string, unknown>) => {
                handlers.onEvent({ id: ++eventId, event, data });
            };
            const processRequest = async () => {
                try {
                    const userID: string = await getUserID();
                    const turns: { role: string, content: string }[] = Array.isArray(request.history) ? request.history.slice() : [];
                    let message: string = '';
                    if (turns.length && turns[turns.length - 1].role === 'user') {
                        message = String(turns[turns.length - 1].content || '');
                    } else if (request.userMessage && Array.isArray(request.userMessage.segments)) {
                        message = request.userMessage.segments
                            .map((s: any) => s.type === 'text' ? (s.text || '') : '').join('').trim();
                    }
                    const response = await fetch(AI_SERVICE_URL + '/api/stream', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': userID
                        },
                        body: JSON.stringify({ message }),
                        signal: controller.signal
                    });
                    if (!response.ok) {
                        const errorText = await response.text();
                        throw new Error(errorText || `HTTP Error ${response.status}`);
                    }
                    if (!response.body) {
                        throw new Error('AI response stream is unavailable.');
                    }
                    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
                    try {
                        while (true) {
                            const result = await reader.read();
                            if (result.done) {
                                break;
                            }
                            if (result.value) {
                                emitEvent('text.delta', { text: result.value });
                            }
                        }
                    } finally {
                        reader.releaseLock();
                    }
                    emitEvent('run.finished', { status: 'complete', canContinue: false });
                } catch (error) {
                    const err = error as Error;
                    if (err.name !== 'AbortError') {
                        handlers.onError({ code: 'ai_request_error', message: err.message, retryable: true });
                    }
                } finally {
                    handlers.onClose();
                    if (activeAbortController === controller) {
                        activeAbortController = null;
                    }
                }
            };
            void processRequest();
            return { abort: () => controller.abort() };
        },
        cancel: (_runId?: string) => {
            if (activeAbortController) {
                activeAbortController.abort();
                activeAbortController = null;
            }
        }
    };
}

@Component({
    selector: 'control-content',
    templateUrl: 'ai-assistant.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class AIAssistantComponent {
    public value: string = '<h3>AI Assistant in the Modern Rich Text Editor</h3><p>The Modern Rich Text Editor AI Assistant helps users create, improve, and manage content directly within the editor. Users can chat with AI, run commands on selected text or the document, ask questions, and insert or replace content with AI responses.</p><h4>Key Features</h4><ul><li><strong>Chat with AI:</strong> Ask questions and get writing assistance.</li><li><strong>AI Commands:</strong> Rewrite, summarize, expand, or proofread content.</li><li><strong>AI Query:</strong> Ask questions about the document or selected text.</li><li><strong>Insert or Replace:</strong> Add AI responses to the document or replace existing content.</li></ul><h4>Getting Started</h4><p>Select text or place the cursor in the document, choose an AI command or open the AI Assistant, enter a prompt, and review the response. You can then insert the response or use it to replace existing content.</p><blockquote><p>AI supports the writing process while users remain in control of the final content.</p></blockquote>';

    public extensions: any[] = [basicExtension, aiAssistExtension, markdownExtension, linkExtension, imageExtension, tableExtension];

    public tools: ToolbarSettingsModel = {
        items: ['AIQuickActions', 'AIAssist', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignment', '|', 'BulletFormatList', 'NumberFormatList', '|', 'Link', 'Image', 'Table']
    };

    public aiAssistSettings: any = {
        provider: createBackendProvider(),
        enableHistory: true,
        promptPlaceholder: 'Ask AI anything...',
        promptSuggestions: [
                'Improve this content',
                'Summarize this document',
                'Fix grammar and spelling'
            ],
        skills: [
            { id: 'proofread', name: 'Proofread', description: 'Fix spelling and grammar', sample: 'Proofread the selection' },
            { id: 'outline', name: 'Outline', description: 'Turn notes into an outline', sample: 'Outline this document' }
        ],
        connectors: [
            { id: 'web', name: 'Web search', description: 'Search the public web', tools: [{ id: 'search' }] },
            {
                id: 'gdrive', name: 'Google Drive', serverUrl: 'https://mcp.example.com/drive', status: 'connected',
                tools: [{ id: 'search_files' }, { id: 'read_file' }, { id: 'list_folders' }]
            }
        ],
        allowCustomConnectors: true
    };
}
