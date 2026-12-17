import { Component, ViewChild, ViewEncapsulation, Inject } from '@angular/core';
import { AIAssistViewModule, AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-angular-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

@Component({
    selector: 'control-content',
    templateUrl: 'ai-connector.html',
    styleUrls: ['ai-connector.component.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [AIAssistViewModule]
})
export class AIAssistConnectorComponent {
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = [
            'ai-connector.html',
            'ai-connector.component.css'
        ];
    }

    @ViewChild('connectorAIAssistView')
    public connectorAIAssistView: AIAssistViewComponent;
    public allowCustomConnectors: boolean = true;
    public promptPlaceholder: string = 'Type @ for connectors or / for skills';
    public conversationStorage: string = 'Memory';
    public promptSuggestions: string[] = [
        '@World clock what time is it in Tokyo and Lima?',
        '/Explain simply what is an MCP connector?',
        '@DeepWiki how does routing work in the vercel/next.js repository?'
    ];
    public connectors: any[] = [
        {
            id: 'clock',
            name: 'World clock',
            glyph: 'WC',
            color: '#0369a1',
            description: 'Local time in any IANA time zone',
            status: 'connected',
            enabled: true,
            transport: 'In browser',
            tools: [
                {
                    id: 'get_local_time',
                    description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
                    permission: 'allow'
                }
            ]
        }
    ];
    public skills: any[] = [
        {
            id: 'explain',
            name: 'Explain simply',
            description: 'Explains a topic for a newcomer.',
            instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.',
            sample: 'Explain what an MCP connector is'
        },
        {
            id: 'code-review',
            name: 'Code reviewer',
            description: 'Reviews code for bugs, security and readability.',
            instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.',
            sample: 'Review this function for bugs'
        },
        {
            id: 'diagram',
            name: 'Diagrammer',
            description: 'Turns processes into Mermaid diagrams.',
            instructions: 'Answer with a Mermaid diagram in a mermaid code block and a two-sentence explanation.',
            sample: 'Diagram how a prompt reaches an MCP server'
        }
    ];
    public mcpServers: any[] = [
        {
            id: 'deepwiki',
            name: 'DeepWiki',
            url: 'https://mcp.deepwiki.com/mcp',
            glyph: 'DW',
            color: '#2563eb',
            description: 'Documentation of public GitHub repositories'
        }
    ];
    public tools: any[] = [
        {
            name: 'get_local_time',
            connector: 'clock',
            description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
            parameters: {
                type: 'object',
                properties: { timeZone: { type: 'string' } },
                required: ['timeZone']
            },
            permission: 'allow',
            execute: (args: any) => {
                const zone = (args && args.timeZone) ? String(args.timeZone) : 'UTC';
                let text: string;
                try {
                    text = new Date().toLocaleString('en-US', {
                        timeZone: zone,
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    }) + ' (' + zone + ')';
                } catch (e) {
                    text = 'Unknown time zone "' + zone + '". Use an IANA name such as Asia/Tokyo.';
                }
                return { kind: 'text', text: text };
            }
        }
    ];
    private abortController?: AbortController;
    private followUps: string[] = [
        '@World clock what time is it in London?',
        '/Diagrammer show how a connector is used',
        '@DeepWiki which transports does modelcontextprotocol/typescript-sdk support?'
    ];

    public onPromptRequest = async (args: PromptRequestEventArgs): Promise<void> => {
        this.abortController = new AbortController();
        const aiArgs = {
            prompt: args.prompt,
            systemPrompt: this.buildSystemPrompt(args)
        };
        const result: any = await getOpenAIModelAssistview(aiArgs, this.abortController);
        if (this.connectorAIAssistView) {
            this.connectorAIAssistView.addPromptResponse(result && result.response ? result.response : result, true);
            this.connectorAIAssistView.promptSuggestions = this.followUps;
        }
    };

    public onCustomConnectorAdd = (args: any): void => {
        args.status = 'connected';
    };

    private buildSystemPrompt(args: any): string {
        const mentions = this.mentionedNames(args);
        const parts = [
            'You are an AI assistant that uses skills and connectors.',
            'World clock is a local connector. Its get_local_time tool returns the current time in an IANA time zone.',
            'DeepWiki is a remote MCP connector at https://mcp.deepwiki.com/mcp for public GitHub documentation.',
            'When a skill is mentioned, follow its instructions. When a connector is mentioned, answer using that connector context and name it in the response.'
        ];
        this.skills.forEach((skill) => {
            if (mentions.indexOf(skill.name) > -1) {
                parts.push('Skill ' + skill.name + ': ' + skill.instructions);
            }
        });
        if (mentions.length) {
            parts.push('Selected in this prompt: ' + mentions.join(', ') + '.');
        }
        return parts.join('\n');
    }

    private mentionedNames(args: any): string[] {
        const names: string[] = [];
        const list = (args && (args.mentions || args.mentionedItems)) || [];
        list.forEach((item: any) => {
            let name = item && (item.name || item.text || item.id || item.connectorName);
            if (typeof item === 'string') {
                name = item;
            }
            if (name && names.indexOf(name) < 0) {
                names.push(name);
            }
        });
        ['World clock', 'DeepWiki', 'Explain simply', 'Code reviewer', 'Diagrammer'].forEach((name) => {
            if (args && args.prompt && args.prompt.indexOf(name) > -1 && names.indexOf(name) < 0) {
                names.push(name);
            }
        });
        return names;
    }

    public stopRespondingClick = (): void => {
        if (this.abortController) {
            this.abortController.abort();
        }
    };
}
