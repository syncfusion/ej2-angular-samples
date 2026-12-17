import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { BrowserModule } from '@angular/platform-browser';
import { AIAssistDefaultComponent } from './ai-default.component';
import { AIAssistCustomViewsComponent } from './ai-custom-views.component';
import { AIAssistStreamComponent } from './ai-streaming.component';
import { AIAssistAttachmentComponent } from './ai-attachments.component';
import { AIAssistTemplateComponent } from './ai-template.component';
import { SpeechToTextAssistComponent } from './ai-speech-to-text.component';
import { TextToSpeechAssistComponent } from './ai-text-to-speech.component';
import { AIAssistOverviewComponent } from './ai-overview.component';
import { AIAssistGenerativeUIComponent } from './ai-generative-ui.component';
import { AIAssistThinkingComponent } from './ai-thinking.component';
import { AIAssistLoadingIndicatorComponent } from './ai-loading-indicator.component';
import { AIAssistTelemetryComponent } from './ai-telemetry.component';
import { AIAssistModelPickerComponent } from './ai-model-picker.component';
import { AIAssistAgentModesComponent } from './ai-agent-modes.component';
import { AIAssistCitationsComponent } from './ai-citations.component';
import { AIAssistContextWindowComponent } from './ai-context-window.component';
import { AIAssistConversationHistoryComponent } from './ai-conversation-history.component';
import { AIAssistQuoteComponent } from './ai-quote.component';
import { AIAssistAgentComponent } from './ai-agent.component';
import { AIAssistCheckpointsComponent } from './ai-checkpoints.component';
import { AIAssistMathComponent } from './ai-math.component';
import { AIAssistDiagramsComponent } from './ai-diagrams.component';
import { AIAssistConnectorComponent } from './ai-connector.component';
import { AIAssistVoiceModeComponent } from './ai-voice-mode.component';
import { AIAssistSplitViewComponent } from './ai-split-view.component';
import { PrimitivesAgentActivityComponent } from './primitives-agent-activity.component';
import { PrimitivesAgentSelectorComponent } from './primitives-agent-selector.component';
import { PrimitivesAgentTraceComponent } from './primitives-agent-trace.component';
import { PrimitivesApprovalCardComponent } from './primitives-approval-card.component';
import { PrimitivesCitationViewerComponent } from './primitives-citation-viewer.component';
import { PrimitivesConversationManagerComponent } from './primitives-conversation-manager.component';
import { PrimitivesModelSelectorComponent } from './primitives-model-selector.component';
import { PrimitivesPromptInputComponent } from './primitives-prompt-input.component';
import { PrimitivesToolCallComponent } from './primitives-tool-call.component';


export const aiassistviewAppRoutes: Object[] = [
    { path: ':theme/ai-assistview/ai-overview', component: AIAssistOverviewComponent, name: 'Overview', type: 'update', description: 'Combines streaming, generative UI, attachments, speech, agent modes, citations, history, plans, diagrams and skills and MCP connectors in one overview UI.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-overview.component.ts', path: './src/ai-assistview/ai-overview.component.ts'},
        {displayName: 'ai-overview.html', path: './src/ai-assistview/ai-overview.html'},
        {displayName: 'ai-overview.component.css', path: './src/ai-assistview/ai-overview.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-default', component: AIAssistDefaultComponent, name: 'Default Functionalities', description: 'Showcases the default combinations of the AiAssistView component.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-default.component.ts', path: './src/ai-assistview/ai-default.component.ts'},
        {displayName: 'ai-default.html', path: './src/ai-assistview/ai-default.html'},
        {displayName: 'ai-default.component.css', path: './src/ai-assistview/ai-default.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-streaming', component: AIAssistStreamComponent, name: 'Streaming Response', description: 'Showcases the AiAssistView component with its streaming support.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-streaming.component.ts', path: './src/ai-assistview/ai-streaming.component.ts'},
        {displayName: 'ai-streaming.html', path: './src/ai-assistview/ai-streaming.html'},
        {displayName: 'ai-streaming.component.css', path: './src/ai-assistview/ai-streaming.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-attachments', component: AIAssistAttachmentComponent, name: 'File Attachments', description: 'Showcases the AiAssistView control with its attachment support.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-attachments.component.ts', path: './src/ai-assistview/ai-attachments.component.ts'},
        {displayName: 'ai-attachments.html', path: './src/ai-assistview/ai-attachments.html'},
        {displayName: 'ai-attachments.component.css', path: './src/ai-assistview/ai-attachments.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-generative-ui', component: AIAssistGenerativeUIComponent, name: 'Generative UI Responses', description: 'Demonstrates the AI generated UI responses in the AiAssistView component', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-generative-ui.component.ts', path: './src/ai-assistview/ai-generative-ui.component.ts'},
        {displayName: 'ai-generative-ui.html', path: './src/ai-assistview/ai-generative-ui.html'},
        {displayName: 'ai-generative-ui.component.css', path: './src/ai-assistview/ai-generative-ui.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-thinking', component: AIAssistThinkingComponent, name: 'Chain of Thoughts', description: 'Demonstrates the AI generated thinking UI in the AiAssistView component', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-thinking.component.ts', path: './src/ai-assistview/ai-thinking.component.ts'},
        {displayName: 'ai-thinking.html', path: './src/ai-assistview/ai-thinking.html'},
        {displayName: 'ai-thinking.component.css', path: './src/ai-assistview/ai-thinking.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-model-picker', type: 'new', component: AIAssistModelPickerComponent, name: 'Model Picker', description: 'Showcases the model picker of the AiAssistView control, used to choose the model that answers the next prompt.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-model-picker.component.ts', path: './src/ai-assistview/ai-model-picker.component.ts'},
        {displayName: 'ai-model-picker.html', path: './src/ai-assistview/ai-model-picker.html'},
        {displayName: 'ai-model-picker.component.css', path: './src/ai-assistview/ai-model-picker.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-agent-modes', type: 'new', component: AIAssistAgentModesComponent, name: 'Agent Modes', description: 'Showcases the agent modes of the AiAssistView control, used to choose Ask, Plan, Agent, or a custom agent for the next prompt.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-agent-modes.component.ts', path: './src/ai-assistview/ai-agent-modes.component.ts'},
        {displayName: 'ai-agent-modes.html', path: './src/ai-assistview/ai-agent-modes.html'},
        {displayName: 'ai-agent-modes.component.css', path: './src/ai-assistview/ai-agent-modes.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-citations', type: 'new', component: AIAssistCitationsComponent, name: 'Citations', description: 'Showcases citations in the AiAssistView control, rendering source references in a response as citation chips.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-citations.component.ts', path: './src/ai-assistview/ai-citations.component.ts'},
        {displayName: 'ai-citations.html', path: './src/ai-assistview/ai-citations.html'},
        {displayName: 'ai-citations.component.css', path: './src/ai-assistview/ai-citations.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-context-window', type: 'new', component: AIAssistContextWindowComponent, name: 'Context Window', description: 'Showcases the context window of the AiAssistView control, which shows how much of the model\'s context window the conversation uses.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-context-window.component.ts', path: './src/ai-assistview/ai-context-window.component.ts'},
        {displayName: 'ai-context-window.html', path: './src/ai-assistview/ai-context-window.html'},
        {displayName: 'ai-context-window.component.css', path: './src/ai-assistview/ai-context-window.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-conversation-history', type: 'new', component: AIAssistConversationHistoryComponent, name: 'Conversation History', description: 'Showcases the conversation history of the AiAssistView control, which keeps earlier conversations available from the history panel.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-conversation-history.component.ts', path: './src/ai-assistview/ai-conversation-history.component.ts'},
        {displayName: 'ai-conversation-history.html', path: './src/ai-assistview/ai-conversation-history.html'},
        {displayName: 'ai-conversation-history.component.css', path: './src/ai-assistview/ai-conversation-history.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-quote', type: 'new', component: AIAssistQuoteComponent, name: 'Quote Reply', description: 'Demonstrates quoting selected answer text into the next prompt in the AiAssistView component.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-quote.component.ts', path: './src/ai-assistview/ai-quote.component.ts'},
        {displayName: 'ai-quote.html', path: './src/ai-assistview/ai-quote.html'},
        {displayName: 'ai-quote.component.css', path: './src/ai-assistview/ai-quote.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-agent', type: 'new', component: AIAssistAgentComponent, name: 'Agent Plans', description: 'Demonstrates agent plans under quote reply: a quoted answer becomes an editable plan the user approves before the assistant works through each step.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-agent.component.ts', path: './src/ai-assistview/ai-agent.component.ts'},
        {displayName: 'ai-agent.html', path: './src/ai-assistview/ai-agent.html'},
        {displayName: 'ai-agent.component.css', path: './src/ai-assistview/ai-agent.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-checkpoints', type: 'new', component: AIAssistCheckpointsComponent, name: 'Checkpoints', description: 'Demonstrates checkpoints: a restore point is recorded before each README edit, and Restore puts the document back.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-checkpoints.component.ts', path: './src/ai-assistview/ai-checkpoints.component.ts'},
        {displayName: 'ai-checkpoints.html', path: './src/ai-assistview/ai-checkpoints.html'},
        {displayName: 'ai-checkpoints.component.css', path: './src/ai-assistview/ai-checkpoints.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-math', type: 'new', component: AIAssistMathComponent, name: 'Math Equations', description: 'Demonstrates LaTeX formulas in AI AssistView answers, rendered with KaTeX.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-math.component.ts', path: './src/ai-assistview/ai-math.component.ts'},
        {displayName: 'ai-math.html', path: './src/ai-assistview/ai-math.html'},
        {displayName: 'ai-math.component.css', path: './src/ai-assistview/ai-math.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-diagrams', type: 'new', component: AIAssistDiagramsComponent, name: 'Mermaid Diagrams', description: 'Demonstrates Mermaid diagrams in AI AssistView answers, with Diagram, Code, Copy, and Open in canvas.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-diagrams.component.ts', path: './src/ai-assistview/ai-diagrams.component.ts'},
        {displayName: 'ai-diagrams.html', path: './src/ai-assistview/ai-diagrams.html'},
        {displayName: 'ai-diagrams.component.css', path: './src/ai-assistview/ai-diagrams.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-loading-indicator', component: AIAssistLoadingIndicatorComponent, name: 'Loading Indicator', description: 'Demonstrates different AI response loading indicator styles that can be shown while the AI response is being generated in the AiAssistView component.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-loading-indicator.component.ts', path: './src/ai-assistview/ai-loading-indicator.component.ts'},
        {displayName: 'ai-loading-indicator.html', path: './src/ai-assistview/ai-loading-indicator.html'},
        {displayName: 'ai-loading-indicator.component.css', path: './src/ai-assistview/ai-loading-indicator.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-telemetry', component: AIAssistTelemetryComponent, name: 'Telemetry', description: 'Showcases the telemetry feature of the AiAssistView control.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-telemetry.component.ts', path: './src/ai-assistview/ai-telemetry.component.ts'},
        {displayName: 'ai-telemetry.html', path: './src/ai-assistview/ai-telemetry.html'},
        {displayName: 'ai-telemetry.component.css', path: './src/ai-assistview/ai-telemetry.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-template', type: "update", component: AIAssistTemplateComponent, name: 'Template', description: 'Showcases the template properties of the AiAssistView component.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-template.component.ts', path: './src/ai-assistview/ai-template.component.ts'},
        {displayName: 'ai-template.html', path: './src/ai-assistview/ai-template.html'},
        {displayName: 'ai-template.component.css', path: './src/ai-assistview/ai-template.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-connector', type: 'new', component: AIAssistConnectorComponent, name: 'Skills & Connectors', description: 'Showcases Skills and MCP connectors in the AI AssistView, including the @ menu, slash skills and the Skills & connectors view.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-connector.component.ts', path: './src/ai-assistview/ai-connector.component.ts'},
        {displayName: 'ai-connector.html', path: './src/ai-assistview/ai-connector.html'},
        {displayName: 'ai-connector.component.css', path: './src/ai-assistview/ai-connector.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-custom-views', component: AIAssistCustomViewsComponent, name: 'Custom Views', description: 'Showcases the views combinations of the AiAssistView component.', category: 'AI AssistView', order: '01', sourceFiles: [
        {displayName: 'ai-custom-views.component.ts', path: './src/ai-assistview/ai-custom-views.component.ts'},
        {displayName: 'ai-custom-views.html', path: './src/ai-assistview/ai-custom-views.html'},
        {displayName: 'ai-custom-views.component.css', path: './src/ai-assistview/ai-custom-views.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/primitives-agent-activity', type: 'new', component: PrimitivesAgentActivityComponent, name: 'Agent Activity', description: 'Demonstrates the Agent Activity primitive showing the live status, steps and progress of an agent run, with an approval card for review.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-agent-activity.component.ts', path: './src/ai-assistview/primitives-agent-activity.component.ts'},
        {displayName: 'primitives-agent-activity.html', path: './src/ai-assistview/primitives-agent-activity.html'},
        {displayName: 'primitives-agent-activity.component.css', path: './src/ai-assistview/primitives-agent-activity.component.css'}
    ] },
    { path: ':theme/ai-assistview/primitives-agent-selector', type: 'new', component: PrimitivesAgentSelectorComponent, name: 'Agent Selector', description: 'Demonstrates the Agent Selector primitive, a dropdown for choosing the agent that handles a message, shown next to the model selector in a composer.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-agent-selector.component.ts', path: './src/ai-assistview/primitives-agent-selector.component.ts'},
        {displayName: 'primitives-agent-selector.html', path: './src/ai-assistview/primitives-agent-selector.html'},
        {displayName: 'primitives-agent-selector.component.css', path: './src/ai-assistview/primitives-agent-selector.component.css'}
    ] },
    { path: ':theme/ai-assistview/primitives-agent-trace', type: 'new', component: PrimitivesAgentTraceComponent, name: 'Agent Trace', description: 'Demonstrates the Agent Trace primitive showing completed, failed and live agent runs as a span tree with timeline, tokens and cost.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-agent-trace.component.ts', path: './src/ai-assistview/primitives-agent-trace.component.ts'},
        {displayName: 'primitives-agent-trace.html', path: './src/ai-assistview/primitives-agent-trace.html'},
        {displayName: 'primitives-agent-trace.component.css', path: './src/ai-assistview/primitives-agent-trace.component.css'},
        {displayName: 'primitives-data.ts', path: './src/ai-assistview/primitives-data.ts'}
    ] },
    { path: ':theme/ai-assistview/primitives-approval-card', type: 'new', component: PrimitivesApprovalCardComponent, name: 'Approval Card', description: 'Demonstrates the Approval Card primitive for approving, editing or rejecting an agent action with Fields, Diff and Command previews.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-approval-card.component.ts', path: './src/ai-assistview/primitives-approval-card.component.ts'},
        {displayName: 'primitives-approval-card.html', path: './src/ai-assistview/primitives-approval-card.html'},
        {displayName: 'primitives-approval-card.component.css', path: './src/ai-assistview/primitives-approval-card.component.css'}
    ] },
    { path: ':theme/ai-assistview/primitives-citation-viewer', type: 'new', component: PrimitivesCitationViewerComponent, name: 'Citation Viewer', description: 'Demonstrates the Citation Viewer primitive turning [n] markers in an answer into citation chips with source details.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-citation-viewer.component.ts', path: './src/ai-assistview/primitives-citation-viewer.component.ts'},
        {displayName: 'primitives-citation-viewer.html', path: './src/ai-assistview/primitives-citation-viewer.html'},
        {displayName: 'primitives-citation-viewer.component.css', path: './src/ai-assistview/primitives-citation-viewer.component.css'},
        {displayName: 'primitives-data.ts', path: './src/ai-assistview/primitives-data.ts'}
    ] },
    { path: ':theme/ai-assistview/primitives-conversation-manager', type: 'new', component: PrimitivesConversationManagerComponent, name: 'Conversation Manager', description: 'Demonstrates the Conversation Manager primitive, a chat history sidebar with search, pin, archive, delete with undo, branch, import and export.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-conversation-manager.component.ts', path: './src/ai-assistview/primitives-conversation-manager.component.ts'},
        {displayName: 'primitives-conversation-manager.html', path: './src/ai-assistview/primitives-conversation-manager.html'},
        {displayName: 'primitives-conversation-manager.component.css', path: './src/ai-assistview/primitives-conversation-manager.component.css'}
    ] },
    { path: ':theme/ai-assistview/primitives-model-selector', type: 'new', component: PrimitivesModelSelectorComponent, name: 'Model Selector', description: 'Demonstrates the Model Selector primitive, a dropdown trigger for choosing the model and thinking level in a chat composer.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-model-selector.component.ts', path: './src/ai-assistview/primitives-model-selector.component.ts'},
        {displayName: 'primitives-model-selector.html', path: './src/ai-assistview/primitives-model-selector.html'},
        {displayName: 'primitives-model-selector.component.css', path: './src/ai-assistview/primitives-model-selector.component.css'}
    ] },
    { path: ':theme/ai-assistview/primitives-prompt-input', type: 'new', component: PrimitivesPromptInputComponent, name: 'Prompt Input', description: 'Demonstrates the Prompt Input primitive, a chat composer with attachments, dictation and a send-to-stop cycle.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-prompt-input.component.ts', path: './src/ai-assistview/primitives-prompt-input.component.ts'},
        {displayName: 'primitives-prompt-input.html', path: './src/ai-assistview/primitives-prompt-input.html'},
        {displayName: 'primitives-prompt-input.component.css', path: './src/ai-assistview/primitives-prompt-input.component.css'}
    ] },
    { path: ':theme/ai-assistview/primitives-tool-call', type: 'new', component: PrimitivesToolCallComponent, name: 'Tool Call', description: 'Demonstrates the Tool Call primitive showing an agent tool call through approval, progress, result, error and denied states.', category: 'Primitives', order: '02', sourceFiles: [
        {displayName: 'primitives-tool-call.component.ts', path: './src/ai-assistview/primitives-tool-call.component.ts'},
        {displayName: 'primitives-tool-call.html', path: './src/ai-assistview/primitives-tool-call.html'},
        {displayName: 'primitives-tool-call.component.css', path: './src/ai-assistview/primitives-tool-call.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-speech-to-text', component: SpeechToTextAssistComponent, name: 'Speech To Text', description: 'Demonstrates the AI AssistView component integrated  the built-in Speech-to-Text functionality, enabling users to interact using voice input transcribed into text.', category: 'Speech', order: '03', sourceFiles: [
        {displayName: 'ai-speech-to-text.component.ts', path: './src/ai-assistview/ai-speech-to-text.component.ts'},
        {displayName: 'ai-speech-to-text.html', path: './src/ai-assistview/ai-speech-to-text.html'},
        {displayName: 'ai-speech-to-text.component.css', path: './src/ai-assistview/ai-speech-to-text.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-voice-mode', type: 'new', component: AIAssistVoiceModeComponent, name: 'Voice Mode', description: 'Showcases voice mode of the AiAssistView control, a live voice conversation from the prompt input.', category: 'Speech', order: '03', sourceFiles: [
        {displayName: 'ai-voice-mode.component.ts', path: './src/ai-assistview/ai-voice-mode.component.ts'},
        {displayName: 'ai-voice-mode.html', path: './src/ai-assistview/ai-voice-mode.html'},
        {displayName: 'ai-voice-mode.component.css', path: './src/ai-assistview/ai-voice-mode.component.css'},
        {displayName: 'promptResponseData.ts', path: './src/ai-assistview/promptResponseData.ts'}
    ] },
    { path: ':theme/ai-assistview/ai-text-to-speech', component: TextToSpeechAssistComponent, name: 'Text To Speech', description: 'Demonstrates the AiAssistView component integrated with Text-to-Speech functionality, allowing AI-generated responses to be vocalized for voice-based interaction.', category: 'Speech', order: '03', sourceFiles: [
        {displayName: 'ai-text-to-speech.component.ts', path: './src/ai-assistview/ai-text-to-speech.component.ts'},
        {displayName: 'ai-text-to-speech.html', path: './src/ai-assistview/ai-text-to-speech.html'},
        {displayName: 'ai-text-to-speech.component.css', path: './src/ai-assistview/ai-text-to-speech.component.css'}
    ] },
    { path: ':theme/ai-assistview/ai-split-view', type: 'new', component: AIAssistSplitViewComponent, name: 'Split View', description: 'Demonstrates split view with a maximum of 6 conversations arranged in 3 rows and 3 columns.', category: 'Use Cases', order: '04', sourceFiles: [
        {displayName: 'ai-split-view.component.ts', path: './src/ai-assistview/ai-split-view.component.ts'},
        {displayName: 'ai-split-view.html', path: './src/ai-assistview/ai-split-view.html'},
        {displayName: 'ai-split-view.component.css', path: './src/ai-assistview/ai-split-view.component.css'}
    ] }
];

export const AIAssistSampleModule: ModuleWithProviders<any> = RouterModule.forChild(aiassistviewAppRoutes);

