/**
 * BPMN Editor sample
 */

// Importing needed dependencies for diagram
import { Component, ViewEncapsulation, ViewChild, Inject } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import {
    DiagramComponent, SymbolPaletteModule, DiagramModule, BpmnDiagrams, UndoRedo, ImportAndExportBPMN,
    PrintAndExport, DiagramTools, SnapConstraints, SnapSettingsModel, NodeModel, ConnectorModel, Node, Connector,
    SymbolInfo, PaletteModel, ISelectionChangeEventArgs, BpmnImportResult,
    BpmnImportDiagnostic, BpmnExportResult, BpmnExportDiagnostic, BpmnShapeModel, SwimLaneModel, Diagram, SymbolPalette,
    ContextMenuSettingsModel, DiagramContextMenu, DiagramBeforeMenuOpenEventArgs, BpmnLoops, BpmnTriggers, BpmnBoundary,
    BpmnDataObjects, BpmnTasks, BpmnEvents, BpmnGateways, NodeConstraints
} from '@syncfusion/ej2-angular-diagrams';
import { ButtonModule, CheckBoxModule, ChangeEventArgs as CheckChangeArgs } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, ChangeEventArgs as ListChangeArgs } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ExpandMode, MenuEventArgs } from '@syncfusion/ej2-navigations';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { bpmnExamples, BpmnExample } from './bpmn-editor-data';
SymbolPalette.Inject(BpmnDiagrams);
Diagram.Inject(BpmnDiagrams, UndoRedo, DiagramContextMenu, ImportAndExportBPMN, PrintAndExport);

// ---------- Palette ----------

// Symbol ids are used as CSS selectors by the palette, so they have no spaces; the label is what people see.
const flowNode = (id: string, label: string, width: number, height: number, shape: BpmnShapeModel): NodeModel =>
    ({ id: id, width: width, height: height, shape: shape, tooltip: { content: label }, addInfo: { label: label } });
const flow = (id: string, label: string, shape: object): ConnectorModel =>
    ({ id: id, type: 'Orthogonal', sourcePoint: { x: 0, y: 0 }, targetPoint: { x: 50, y: 50 }, shape: shape, tooltip: { content: label },
       addInfo: { label: label } } as ConnectorModel);

const palettes: PaletteModel[] = [
    {
        id: 'events', title: 'Events', expanded: true, symbols: [
            flowNode('StartEvent', 'Start', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } }),
            flowNode('IntermediateEvent', 'Intermediate', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate' } }),
            flowNode('EndEvent', 'End', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'End' } }),
            flowNode('NonInterruptingStartEvent', 'NonInterruptingStart', 40, 40, { type: 'Bpmn', shape: 'Event',
                event: { event: 'NonInterruptingStart'} })
        ]
    },
    {
        id: 'activities', title: 'Activities', expanded: true, symbols: [
            flowNode('Task', 'Task', 96, 64, { type: 'Bpmn', shape: 'Activity', activity: { activity: 'Task' } }),
            flowNode('SubProcess', 'Sub-process', 96, 64, {
                type: 'Bpmn', shape: 'Activity', activity: { activity: 'SubProcess', subProcess: { collapsed: true } }
            }),
            flowNode('CallActivity', 'Call activity', 96, 64, { type: 'Bpmn', shape: 'Activity', activity: { activity: 'Task', task: { call: true } } }),
            flowNode('UserTask', 'User task', 96, 64, { type: 'Bpmn', shape: 'Activity',
                activity: { activity: 'Task', task: { type: 'User' } } })
        ]
    },
    {
        id: 'gateways', title: 'Gateways', expanded: true, symbols: [
            flowNode('ExclusiveGateway', 'Exclusive', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Exclusive' } }),
            flowNode('ParallelGateway', 'Parallel', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Parallel' } }),
            flowNode('InclusiveGateway', 'Inclusive', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Inclusive' } }),
            flowNode('EventBasedGateway', 'Event-based', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'EventBased' } })
        ]
    },
    {
        id: 'data', title: 'Data and artifacts', expanded: true, symbols: [
            flowNode('DataObject', 'Data object', 40, 50, { type: 'Bpmn', shape: 'DataObject', dataObject: { type: 'None' } }),
            flowNode('DataStore', 'Data store', 50, 50, { type: 'Bpmn', shape: 'DataSource' }),
            flowNode('TextAnnotation', 'Annotation', 90, 50, { type: 'Bpmn', shape: 'TextAnnotation' })
        ]
    },
    {
        id: 'flows', title: 'Flows', expanded: true, symbols: [
            flow('SequenceFlow', 'Sequence', { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' }),
            flow('MessageFlow', 'Message', { type: 'Bpmn', flow: 'Message', message: 'Default' }),
            flow('AssociationFlow', 'Association', { type: 'Bpmn', flow: 'Association', association: 'Directional' })
        ]
    }
];

// Hotel booking template: declare the BPMN nodes and connectors directly in this sample.
const hotelBookingNodes: NodeModel[] = [
    { id: 'Start_BookingRequested', width: 40, height: 40, offsetX: 35, offsetY: 230,
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } } },
    { id: 'HazardEnd', width: 40, height: 40, offsetX: 305, offsetY: 420,
        annotations: [{ content: 'Hazard', verticalAlignment: 'Top', margin: { top: 20 } }],
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
    { id: 'CancelledEnd', width: 40, height: 40, offsetX: 545, offsetY: 420,
        annotations: [{ content: 'Cancelled', verticalAlignment: 'Top', margin: { top: 20 } }],
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End', trigger: 'Cancel' } } },
    { id: 'End_TripBooked', width: 40, height: 40, offsetX: 665, offsetY: 230,
        annotations: [{ content: 'Trip booked', verticalAlignment: 'Top', margin: { top: 20 } }],
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
    { id: 'Start_Tx', width: 30, height: 30, margin: { left: 40, top: 80 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } } },
    { id: 'Task_BookHotel', width: 95, height: 70, margin: { left: 110, top: 20 },
        annotations: [{ content: 'Book hotel', offset: { x: 0.5, y: 0.6 } }],
        shape: { type: 'Bpmn', shape: 'Activity',
            activity: { activity: 'Task', task: { type: 'Service', loop: 'ParallelMultiInstance' } } } },
    { id: 'Boundary_Compensate', width: 30, height: 30, margin: { left: 170, top: 100 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate', trigger: 'Compensation' } } },
    { id: 'Task_ChargeCard', width: 95, height: 70, margin: { left: 290, top: 20 },
        annotations: [{ content: 'Charge credit card', offset: { x: 0.5, y: 0.6 } }],
        shape: { type: 'Bpmn', shape: 'Activity',
            activity: { activity: 'Task', task: { type: 'Service' } } } },
    { id: 'Boundary_CardDeclined', width: 30, height: 30, margin: { left: 350, top: 100 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate', trigger: 'Error' } } },
    { id: 'End_TxDone', width: 30, height: 30, margin: { left: 440, top: 80 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
    { id: 'Task_CancelHotel', width: 90, height: 80, margin: { left: 240, top: 160 },
        annotations: [{ content: 'Cancel hotel reservation', offset: { x: 0.5, y: 0.6 } }],
        shape: { type: 'Bpmn', shape: 'Activity',
            activity: { activity: 'Task', task: { type: 'User', compensation: true } } } },
    { id: 'End_PaymentFailed', width: 30, height: 30, margin: { left: 440, top: 210 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End', trigger: 'Cancel' } } },
    { id: 'Tx_BookTrip', width: 520, height: 250, offsetX: 355, offsetY: 230,
        constraints: NodeConstraints.Default | NodeConstraints.AllowDrop,
        shape: { type: 'Bpmn', shape: 'Activity', activity: { activity: 'SubProcess',
            subProcess: { type: 'Transaction', collapsed: false,
                processes: ['Start_Tx', 'Task_BookHotel', 'Boundary_Compensate', 'Task_ChargeCard',
                    'Boundary_CardDeclined', 'End_TxDone', 'Task_CancelHotel', 'End_PaymentFailed'] } } } }
];

const hotelBookingConnectors: ConnectorModel[] = [
    { id: 'Flow_ToTransaction', type: 'Orthogonal', sourceID: 'Start_BookingRequested', targetID: 'Tx_BookTrip',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_ToTripBooked', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'End_TripBooked',
        sourcePortID: 'success', shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_FailureToHazard', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'HazardEnd',
        sourcePortID: 'failure', annotations: [{ content: 'Booking system failure', offset: 0.5 }],
        segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_CancelToCancelled', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'CancelledEnd',
        sourcePortID: 'cancel', segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_TxToBook', type: 'Orthogonal', sourceID: 'Start_Tx', targetID: 'Task_BookHotel',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_BookToCharge', type: 'Orthogonal', sourceID: 'Task_BookHotel', targetID: 'Task_ChargeCard',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_ChargeToDone', type: 'Orthogonal', sourceID: 'Task_ChargeCard', targetID: 'End_TxDone',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Assoc_Compensate', type: 'Orthogonal', sourceID: 'Boundary_Compensate', targetID: 'Task_CancelHotel',
        shape: { type: 'Bpmn', flow: 'Association', association: 'Directional' },
        style: { strokeDashArray: '2,2' },
        segments: [{ type: 'Orthogonal', length: 30, direction: 'Bottom' }, { type: 'Orthogonal', length: 80, direction: 'Right' }] },
    { id: 'Flow_CannotChargeCard', type: 'Orthogonal', sourceID: 'Boundary_CardDeclined', targetID: 'End_PaymentFailed',
        annotations: [{ content: 'Cannot charge card', offset: 0.5 }],
        segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } }
];

// ---------- Context menu for BPMN shapes ----------

//Initializes the context menu for shapes.
const contextMenu: ContextMenuSettingsModel = {
  show: true, items: [
    {
      text: 'Ad-Hoc', id: 'Adhoc',
      items: [{ text: 'None', iconCss: 'e-adhocs e-bpmn-event e-bpmn-icons e-None', id: 'AdhocNone' },
      { iconCss: 'e-adhocs e-bpmn-icons e-adhoc', text: 'Ad-Hoc', id: 'AdhocAdhoc' }]
    }, {
      text: 'Loop', id: 'Loop',
      items: [{ text: 'None', iconCss: 'e-loop e-bpmn-icons e-None', id: 'LoopNone' },
      { text: 'Standard', iconCss: 'e-loop e-bpmn-icons e-Loop', id: 'Standard' },
      { text: 'Parallel Multi-Instance', iconCss: 'e-loop e-bpmn-icons e-ParallelMI', id: 'ParallelMultiInstance' },
      { text: 'Sequence Multi-Instance', iconCss: 'e-loop e-bpmn-icons e-SequentialMI', id: 'SequenceMultiInstance' }]
    }, {
      text: 'Compensation', id: 'taskCompensation',
      items: [{ text: 'None', iconCss: 'e-compensation e-bpmn-icons e-None', id: 'CompensationNone' },
      { iconCss: 'e-compensation e-bpmn-icons e-Compensation', text: 'Compensation', id: 'CompensationCompensation' }]
    }, {
      text: 'Activity-Type', id: 'Activity-Type',
      items: [{ text: 'Collapsed sub-process', iconCss: 'e-bpmn-icons e-SubProcess', id: 'CollapsedSubProcess' },
      { iconCss: 'e-bpmn-icons e-Task', text: 'Expanded sub-process', id: 'ExpandedSubProcess' }]
    }, {
      text: 'Boundry', id: 'Boundry',
      items: [{ text: 'Default', iconCss: 'e-boundry e-bpmn-icons e-Default', id: 'Default' },
      { text: 'Call', iconCss: 'e-boundry e-bpmn-icons e-Call', id: 'BoundryCall' },
      { text: 'Event', iconCss: 'e-boundry e-bpmn-icons e-Event', id: 'BoundryEvent' }]
    }, {
      text: 'Data Object', id: 'DataObject',
      items: [{ text: 'None', iconCss: 'e-data e-bpmn-icons e-None', id: 'DataObjectNone' },
      { text: 'Input', iconCss: 'e-data e-bpmn-icons e-DataInput', id: 'Input' },
      { text: 'Output', iconCss: 'e-data e-bpmn-icons e-DataOutput', id: 'Output' }]
    }, {
      text: 'Collection', id: 'collection',
      items: [{ text: 'None', iconCss: 'e-collection e-bpmn-icons e-None', id: 'collectionNone' },
      { text: 'Collection', iconCss: 'e-collection e-bpmn-icons e-ParallelMI', id: 'Collectioncollection' }]
    }, {
      text: 'Call', id: 'DeftCall',
      items: [{ text: 'None', iconCss: 'e-call e-bpmn-icons e-None', id: 'CallNone' },
      { text: 'Call', iconCss: 'e-call e-bpmn-icons e-CallActivity', id: 'CallCall' }]
    }, {
      text: 'Trigger Result', id: 'TriggerResult',
      items: [{ text: 'None', id: 'TriggerNone', iconCss: 'e-trigger e-bpmn-icons e-None' },
      { text: 'Message', id: 'Message', iconCss: 'e-trigger e-bpmn-icons e-InMessage' },
      { text: 'Multiple', id: 'Multiple', iconCss: 'e-trigger e-bpmn-icons e-InMultiple' },
      { text: 'Parallel', id: 'Parallel', iconCss: 'e-trigger e-bpmn-icons e-InParallelMultiple' },
      { text: 'Signal', id: 'Signal', iconCss: 'e-trigger e-bpmn-icons e-InSignal' },
      { text: 'Timer', id: 'Timer', iconCss: 'e-trigger e-bpmn-icons e-InTimer' },
      { text: 'Cancel', id: 'Cancel', iconCss: 'e-trigger e-bpmn-icons e-CancelEnd' },
      { text: 'Escalation', id: 'Escalation', iconCss: 'e-trigger e-bpmn-icons e-InEscalation' },
      { text: 'Error', id: 'Error', iconCss: 'e-trigger e-bpmn-icons e-InError' },
      { text: 'Compensation', id: 'triggerCompensation', iconCss: 'e-trigger e-bpmn-icons e-InCompensation' },
      { text: 'Terminate', id: 'Terminate', iconCss: 'e-trigger e-bpmn-icons e-TerminateEnd' },
      { text: 'Conditional', id: 'Conditional', iconCss: 'e-trigger e-bpmn-icons e-InConditional' },
      { text: 'Link', id: 'Link', iconCss: 'e-trigger e-bpmn-icons e-ThrowLinkin' }
      ]
    },
    {
      text: 'Event Type', id: 'EventType',
      items: [{ text: 'Start', id: 'Start', iconCss: 'e-event e-bpmn-icons e-NoneStart', },
      { text: 'Intermediate', id: 'Intermediate', iconCss: 'e-event e-bpmn-icons e-InterruptingNone' },
      { text: 'NonInterruptingStart', id: 'NonInterruptingStart', iconCss: 'e-event e-bpmn-icons e-Noninterruptingstart' },
      { text: 'ThrowingIntermediate', id: 'ThrowingIntermediate', iconCss: 'e-event e-bpmn-icons e-ThrowingIntermediate' },
      {
        text: 'NonInterruptingIntermediate', id: 'NonInterruptingIntermediate',
        iconCss: 'e-event e-bpmn-icons e-NoninterruptingIntermediate'
      },
      { text: 'End', id: 'End', iconCss: 'e-event e-bpmn-icons e-NoneEnd' }]
    }, {
      text: 'Task Type', id: 'TaskType',
      items: [
        { text: 'None', id: 'TaskNone', iconCss: 'e-task e-bpmn-icons e-None' },
        { text: 'Service', id: 'Service', iconCss: 'e-task e-bpmn-icons e-ServiceTask' },
        { text: 'BusinessRule', id: 'BusinessRule', iconCss: 'e-task e-bpmn-icons e-BusinessRule' },
        { text: 'InstantiatingReceive', id: 'InstantiatingReceive', iconCss: 'e-task e-bpmn-icons e-InstantiatingReceive' },
        { text: 'Manual', id: 'Manual', iconCss: 'e-task e-bpmn-icons e-ManualCall' },
        { text: 'Receive', id: 'Receive', iconCss: 'e-task e-bpmn-icons e-InMessage' },
        { text: 'Script', id: 'Script', iconCss: 'e-task e-bpmn-icons e-ScriptCall' },
        { text: 'Send', id: 'Send', iconCss: 'e-task e-bpmn-icons e-OutMessage' },
        { text: 'User', id: 'User', iconCss: 'e-task e-bpmn-icons e-UserCall' },
      ]
    }, {
      text: 'GateWay', id: 'GateWay',
      iconCss: 'e-bpmn-icons e-Gateway', items: [
        { text: 'None', id: 'GatewayNone', iconCss: 'e-gate e-bpmn-icons e-None' },
        { text: 'Exclusive', iconCss: 'e-gate e-bpmn-icons e-ExclusiveGatewayWithMarker', id: 'Exclusive' },
        { text: 'Inclusive', iconCss: 'e-gate e-bpmn-icons e-InclusiveGateway', id: 'Inclusive' },
        { text: 'Parallel', iconCss: 'e-gate e-bpmn-icons e-ParallelGateway', id: 'GatewayParallel' },
        { text: 'Complex', iconCss: 'e-gate e-bpmn-icons e-ComplexGateway', id: 'Complex' },
        { text: 'EventBased', iconCss: 'e-gate e-bpmn-icons e-EventBasedGateway', id: 'EventBased' },
        { text: 'ExclusiveEventBased', iconCss: 'e-gate e-bpmn-icons e-ExclusiveEventBased', id: 'ExclusiveEventBased' },
        { text: 'ParallelEventBased', iconCss: 'e-gate e-bpmn-icons e-ParallelEventBasedGatewaytostart', id: 'ParallelEventBased' }
      ]
    },
  ],
  showCustomMenuOnly: true,
};

// ---------- Import and export notes ----------

type NoteKind = 'Check' | 'Kept' | 'Error';
interface NoteRow { kind: NoteKind; code: string; text: string; ids: string[]; }
interface Report { title: string; fileName: string; source: string; status: string; rows: NoteRow[]; shapes: number; flows: number; }

// Plain-language text for the import codes; codes not listed use the library's own message.
const importNotes: { [code: string]: { kind: NoteKind; text: (count: number) => string } } = {
    BoundaryEventNotAttached: { kind: 'Check', text: (count: number) => plural(count, 'boundary event is', 'boundary events are') +
        ' drawn in place but won’t move with the activity they’re attached to.' },
    NodeRepositioned: { kind: 'Check', text: (count: number) => plural(count, 'shape was', 'shapes were') + ' moved slightly to fit inside its lane.' },
    LaneMembershipConflict: { kind: 'Check', text: (count: number) => plural(count, 'shape is', 'shapes are') +
        ' drawn in a different lane from the one the file lists.' },
    DanglingReference: { kind: 'Check', text: (count: number) => plural(count, 'connection points', 'connections point') +
        ' to something that isn’t in the file, so it wasn’t drawn.' },
    FlattenedLane: { kind: 'Check', text: (count: number) => plural(count, 'nested lane is', 'nested lanes are') +
        ' shown as a top-level lane. The nesting is saved back.' },
    MissingDiagramInfo: { kind: 'Kept', text: (count: number) => plural(count, 'element belongs', 'elements belong') +
        ' to another diagram in the file. It isn’t shown here and is saved back unchanged.' },
    UnsupportedElement: { kind: 'Kept', text: (count: number) => plural(count, 'element has', 'elements have') +
        ' no Syncfusion shape. It’s kept and saved back unchanged.' },
    UnsupportedAttribute: { kind: 'Kept', text: (count: number) => plural(count, 'setting isn’t', 'settings aren’t') +
        ' editable here. They’re saved back unchanged.' },
    UnsupportedExtension: { kind: 'Kept', text: (count: number) => 'Vendor settings (' + plural(count, 'namespace', 'namespaces') +
        ') aren’t editable here. They’re saved back unchanged.' }
};

function plural(count: number, singularText: string, pluralText: string): string {
    return count + ' ' + (count === 1 ? singularText : pluralText);
}

function groupNotes(diagnostics: (BpmnImportDiagnostic | BpmnExportDiagnostic)[], forImport: boolean): NoteRow[] {
    const rows: { [code: string]: NoteRow } = {};
    diagnostics.forEach((diagnostic: BpmnImportDiagnostic | BpmnExportDiagnostic) => {
        const known: { kind: NoteKind; text: (count: number) => string } = forImport ? importNotes[diagnostic.code] : undefined;
        const kind: NoteKind = diagnostic.severity === 'Error' ? 'Error' : known ? known.kind : 'Check';
        const row: NoteRow = rows[diagnostic.code] || (rows[diagnostic.code] = { kind: kind, code: diagnostic.code, text: diagnostic.message, ids: [] });
        if (diagnostic.elementId && row.ids.indexOf(diagnostic.elementId) < 0) { row.ids.push(diagnostic.elementId); }
        const extension: string = (diagnostic as BpmnImportDiagnostic).namespace;
        if (extension && row.ids.indexOf(extension) < 0) { row.ids.push(extension); }
    });
    const order: NoteKind[] = ['Error', 'Check', 'Kept'];
    return Object.keys(rows).map((code: string) => {
        const row: NoteRow = rows[code];
        const known: { kind: NoteKind; text: (count: number) => string } = forImport ? importNotes[code] : undefined;
        if (known) { row.text = known.text(Math.max(1, row.ids.length)); }
        return row;
    }).sort((first: NoteRow, second: NoteRow) => order.indexOf(first.kind) - order.indexOf(second.kind));
}

// The tool a file came from, read from its exporter attribute or its namespaces.
function sourceOf(xml: string): string {
    const exporter: RegExpMatchArray = /\bexporter\s*=\s*"([^"]+)"/.exec(xml);
    if (exporter) { return exporter[1]; }
    const hints: [RegExp, string][] = [[/camunda\.org\/schema/, 'Camunda'], [/signavio\.com/, 'Signavio'], [/bizagi/i, 'Bizagi'],
        [/trisotech\.com/, 'Trisotech'], [/softwareag\.com|aris/i, 'ARIS'], [/boc-group\.com/, 'ADONIS']];
    const hit: [RegExp, string] = hints.filter((hint: [RegExp, string]) => hint[0].test(xml))[0];
    return hit ? hit[1] : 'BPMN 2.0';
}

// ---------- What the properties panel shows ----------

interface Selection {
    id: string; isConnector: boolean; kind: string; label: string; name: string;
    taskType?: string; loop?: string; compensation?: boolean; eventType?: string; trigger?: string; gatewayType?: string;
    collection?: boolean; flow?: string; sequence?: string; kept: string[];
}

const taskTypes: string[] = ['None', 'User', 'Service', 'Manual', 'Script', 'BusinessRule', 'Send', 'Receive', 'InstantiatingReceive'];
const loopTypes: { text: string; value: string }[] = [{ text: 'None', value: 'None' }, { text: 'Standard', value: 'Standard' },
    { text: 'Parallel multi-instance', value: 'ParallelMultiInstance' }, { text: 'Sequential multi-instance', value: 'SequenceMultiInstance' }];
const eventTypes: { text: string; value: string }[] = [{ text: 'Start', value: 'Start' },
    { text: 'Start (non-interrupting)', value: 'NonInterruptingStart' }, { text: 'Intermediate catch', value: 'Intermediate' },
    { text: 'Intermediate (non-interrupting)', value: 'NonInterruptingIntermediate' },
    { text: 'Intermediate throw', value: 'ThrowingIntermediate' }, { text: 'End', value: 'End' }];
const triggers: string[] = ['None', 'Message', 'Timer', 'Conditional', 'Signal', 'Error', 'Escalation', 'Compensation', 'Cancel', 'Link',
    'Multiple', 'Parallel', 'Terminate'];
const gatewayTypes: { text: string; value: string }[] = [{ text: 'Exclusive', value: 'Exclusive' }, { text: 'Parallel', value: 'Parallel' },
    { text: 'Inclusive', value: 'Inclusive' }, { text: 'Complex', value: 'Complex' }, { text: 'Event-based', value: 'EventBased' },
    { text: 'Exclusive event-based', value: 'ExclusiveEventBased' }, { text: 'Parallel event-based', value: 'ParallelEventBased' }];
const sequenceTypes: { text: string; value: string }[] = [{ text: 'Normal', value: 'Normal' }, { text: 'Default', value: 'Default' },
    { text: 'Conditional', value: 'Conditional' }];

// Short property names are the keys of the preserved-node structure produced by the BPMN import, so they are kept as is.
interface PreservedNode { k: string; ns?: string; ln?: string; p?: string; v?: string; a?: string[][]; c?: PreservedNode[]; }

// Lists what the import kept for an element that the diagram can't show: vendor attributes, documentation, conditions and extensions.
function keptFromImport(info: { preserved?: { a?: string[][]; c?: PreservedNode[] } }): string[] {
    const lines: string[] = [];
    const preserved: { a?: string[][]; c?: PreservedNode[] } = info && info.preserved;
    if (!preserved) { return lines; }
    const text: (node: PreservedNode) => string = (node: PreservedNode): string =>
        (node.c || []).map((child: PreservedNode) => child.k === 't' ? child.v : text(child)).join('').trim();
    (preserved.a || []).forEach((attribute: string[]) => { lines.push((attribute[3] ? attribute[3] + ':' : '') + attribute[1] + ' = ' + attribute[2]); });
    (preserved.c || []).forEach((child: PreservedNode) => {
        if (child.k !== 'e') { return; }
        if (child.ln === 'documentation') { lines.push('Documentation: ' + text(child)); } else if (child.ln === 'conditionExpression') {
            lines.push('Condition: ' + text(child));
        } else if (child.ln === 'extensionElements') {
            (child.c || []).filter((extensionNode: PreservedNode) => extensionNode.k === 'e').forEach((extensionNode: PreservedNode) => {
                const readAttribute: (name: string) => string = (name: string): string =>
                    ((extensionNode.a || []).filter((attribute: string[]) => attribute[1] === name)[0] || [])[2];
                const key: string = readAttribute('metaKey') || readAttribute('name');
                const value: string = readAttribute('metaValue') || readAttribute('value') || text(extensionNode);
                lines.push((extensionNode.p ? extensionNode.p + ':' : '') + extensionNode.ln + (key ? ' ' + key : '') + (value ? ' = ' + value : ''));
            });
        } else if (child.ln !== 'property') {
            lines.push((child.p ? child.p + ':' : 'bpmn:') + child.ln);
        }
    });
    return lines.slice(0, 8);
}

function describe(element: Node | Connector): Selection {
    const info: { semanticId?: string; preserved?: { a?: string[][]; c?: PreservedNode[] } } = ((element.addInfo || {}) as { bpmn?: object }).bpmn || {};
    const base: Selection = {
        id: (info as { semanticId?: string }).semanticId || element.id, isConnector: element instanceof Connector, kind: '', label: '',
        name: element.annotations && element.annotations.length ? element.annotations[0].content : '', kept: keptFromImport(info)
    };
    if (element instanceof Connector) {
        const flow: { flow?: string; sequence?: string } = (element.shape || {}) as object;
        return { ...base, kind: 'Flow', label: (flow.flow || 'Sequence') + ' flow', flow: flow.flow || 'Sequence', sequence: flow.sequence || 'Normal' };
    }
    if (element.shape.type === 'SwimLane') {
        const header: { annotation?: { content?: string } } = (element.shape as SwimLaneModel).header || {};
        return { ...base, kind: 'Pool', label: 'Pool', name: header.annotation ? header.annotation.content : '' };
    }
    const shape: BpmnShapeModel = element.shape as BpmnShapeModel;
    switch (shape.shape) {
    case 'Activity': {
        const isTask: boolean = shape.activity.activity === 'Task';
        const task: { type?: string; loop?: string; compensation?: boolean } = (isTask ? shape.activity.task : shape.activity.subProcess) || {};
        return { ...base, kind: isTask ? 'Task' : 'SubProcess', label: isTask ? (task.type && task.type !== 'None' ? task.type + ' task' : 'Task') : 'Sub-process',
            taskType: isTask ? task.type || 'None' : undefined, loop: task.loop || 'None', compensation: !!task.compensation };
    }
    case 'Event':
        return { ...base, kind: 'Event', label: 'Event', eventType: shape.event.event, trigger: shape.event.trigger || 'None' };
    case 'Gateway':
        return { ...base, kind: 'Gateway', label: 'Gateway', gatewayType: shape.gateway.type };
    case 'DataObject':
        return { ...base, kind: 'Data', label: 'Data object', collection: !!(shape.dataObject && shape.dataObject.collection) };
    case 'DataSource':
        return { ...base, kind: 'Data', label: 'Data store' };
    case 'TextAnnotation':
        return { ...base, kind: 'Artifact', label: 'Text annotation' };
    default:
        return { ...base, kind: 'Artifact', label: shape.shape || 'Shape' };
    }
}

// A typed task draws its icon in the top-left corner; a centred two-line name would run into it, so the name sits a little lower.
function taskLabelBelowIcon(node: NodeModel): void {
    const shape: BpmnShapeModel = node.shape as BpmnShapeModel;
    const typed: boolean = !!shape && shape.type === 'Bpmn' && shape.shape === 'Activity' && shape.activity && shape.activity.activity === 'Task' &&
        !!shape.activity.task && !!shape.activity.task.type && shape.activity.task.type !== 'None';
    const offset: { x?: number; y?: number } = typed && node.annotations && node.annotations.length ? node.annotations[0].offset || {} : null;
    if (offset && (offset.x === undefined || offset.x === 0.5) && (offset.y === undefined || offset.y === 0.5)) {
        node.annotations[0].offset = { x: 0.5, y: 0.6 };
    }
}

// ---------- The sample ----------

type StatusTone = 'ok' | 'check' | 'error' | 'info';
type ToolMode = 'select' | 'pan';

/**
 * Component for displaying the BPMN Editor sample.
 * Opens a BPMN 2.0 file from another modeler, edits it, and saves it back as BPMN.
 */
@Component({
    selector: 'control-content', // Angular component selector
    templateUrl: 'bpmn-editor.html', // HTML template file for the component
    styleUrls: ['bpmn-editor.component.css', 'diagram-common.style.css'], // CSS styles specific to the component
    encapsulation: ViewEncapsulation.None, // No view encapsulation
    standalone: true, // Indicates it's a standalone component
    imports: [NgIf, NgFor, SymbolPaletteModule, DiagramModule, ButtonModule, CheckBoxModule, DropDownListModule,
        TextBoxModule, DialogModule, SBActionDescriptionComponent, SBDescriptionComponent]
})
export class BPMNShapesDiagramComponent {
    // Reference to the diagram component
    @ViewChild('diagram')
    public diagram: DiagramComponent;

    public expandMode: ExpandMode = 'Single';
    public palettes: PaletteModel[] = palettes;
    public symbolMargin: { left: number; right: number; top: number; bottom: number } = { left: 7, right: 7, top: 6, bottom: 26 };
    public snapSettings: SnapSettingsModel = {
        constraints: SnapConstraints.ShowLines | SnapConstraints.SnapToLines, gridType: 'Dots',
        horizontalGridlines: { lineColor: '#d1d5db' }, verticalGridlines: { lineColor: '#d1d5db' }
    };
    public contextMenu: ContextMenuSettingsModel = contextMenu;

    // What the properties panel shows. The list holds the one selected item so the panel is rebuilt whenever the selection changes.
    public selection: Selection = null;
    public selectionItems: Selection[] = [];
    public report: Report = null;
    public reportOpen: boolean = false;
    public status: { tone: StatusTone; text: string; file?: string } = { tone: 'info', text: 'Opening example…' };
    public zoom: number = 100;
    public history: { undo: boolean; redo: boolean } = { undo: false, redo: false };
    public tool: ToolMode = 'select';
    public fileName: string = 'hotel-booking.bpmn';
    public dirty: boolean = false;
    public example: string = 'hotel';

    public taskTypes: string[] = taskTypes;
    public loopTypes: { text: string; value: string }[] = loopTypes;
    public eventTypes: { text: string; value: string }[] = eventTypes;
    public triggers: string[] = triggers;
    public gatewayTypes: { text: string; value: string }[] = gatewayTypes;
    public sequenceTypes: { text: string; value: string }[] = sequenceTypes;
    public textValueFields: { text: string; value: string } = { text: 'text', value: 'value' };
    public exampleList: { text: string; value: string }[] = [
        ...bpmnExamples.map((bpmnExample: BpmnExample) => ({ text: bpmnExample.text, value: bpmnExample.id })),
        { text: 'Blank diagram', value: 'blank' }
    ];
    public reportButtons: object[] = [
        { buttonModel: { content: 'Done', isPrimary: true }, click: () => { this.reportOpen = false; } }
    ];

    // Constructor to inject source files
    constructor(@Inject('sourceFiles') private sourceFiles: any) {
        sourceFiles.files = ['bpmn-editor-data.ts', 'bpmn-editor.component.css', 'diagram-common.style.css'];
    }

    public taskLabelBelowIcon: (node: NodeModel) => void = taskLabelBelowIcon;

    public getConnectorDefaults(connector: ConnectorModel): void {
        connector.type = 'Orthogonal';
    }

    public getSymbolInfo(symbol: NodeModel): SymbolInfo {
        return {
            fit: true, width: symbol.width || 50, height: symbol.height || 50,
            // BPMN symbols fill their tile, so the tile area is square and the labels are short.
            description: { text: (symbol.addInfo as { label: string }).label, overflow: 'Ellipsis', wrap: 'NoWrap', fontSize: 10, color: '#374151', fontFamily: 'inherit' }
        };
    }

    public getSymbolNodeDefaults(symbol: NodeModel): void {
        symbol.style.strokeColor = '#374151';
    }

    public created(): void {
        this.loadExample('hotel');
    }

    private setSelection(value: Selection): void {
        this.selection = value;
        this.selectionItems = value ? [value] : [];
    }

    public trackSelection(index: number, item: Selection): string {
        return item.id;
    }

    public refreshChrome(): void {
        const currentDiagram: Diagram = this.diagram;
        this.zoom = Math.round(currentDiagram.scrollSettings.currentZoom * 100);
        this.history = { undo: currentDiagram.historyManager.canUndo, redo: currentDiagram.historyManager.canRedo };
    }

    private countShapes(currentDiagram: Diagram): { shapes: number; flows: number } {
        const shapes: number = currentDiagram.nodes.filter((node: Node) => !node.isLane && !node.isPhase && !node.isHeader && !node.isLaneHeader).length;
        return { shapes: shapes, flows: currentDiagram.connectors.filter((connector: Connector) => !(connector as { isBpmnAnnotationConnector?: boolean }).isBpmnAnnotationConnector).length };
    }

    private async openBpmn(source: string | Blob, name: string, xmlText?: string): Promise<void> {
        const currentDiagram: Diagram = this.diagram;
        this.status = { tone: 'info', text: 'Opening ' + name + '…' };
        const result: BpmnImportResult = await currentDiagram.importFromBpmn(source);
        const text: string = xmlText !== undefined ? xmlText : typeof source === 'string' ? source : await (source as Blob).text();
        const rows: NoteRow[] = groupNotes(result.diagnostics, true);
        const counts: { shapes: number; flows: number } = this.countShapes(currentDiagram);
        const checks: number = rows.filter((row: NoteRow) => row.kind !== 'Kept').length;
        this.report = { title: 'Import report', fileName: name, source: sourceOf(text), status: result.status, rows: rows,
            shapes: counts.shapes, flows: counts.flows };
        if (result.status === 'Failed' || result.status === 'Rejected') {
            const error: NoteRow = rows.filter((row: NoteRow) => row.kind === 'Error')[0];
            this.status = { tone: 'error', text: 'Couldn’t open ' + name + (error ? ': ' + error.text : '.'), file: name };
            return;
        }
        // Imported shapes skip getNodeDefaults, so the same label adjustment is applied here; it isn't an edit the user should undo.
        currentDiagram.nodes.forEach((node: NodeModel) => taskLabelBelowIcon(node));
        currentDiagram.dataBind();
        currentDiagram.clearHistory();
        this.fileName = name;
        this.dirty = false;
        this.setSelection(null);
        currentDiagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 }, canZoomIn: false });
        this.refreshChrome();
        const lost: boolean = result.status === 'Partial';
        this.status = { tone: checks ? 'check' : 'ok', file: name,
            text: (lost ? 'Opened with gaps' : 'Opened, nothing lost') + (checks ? ' · ' + plural(checks, 'thing', 'things') + ' to check' : '') };
        if (lost || rows.some((row: NoteRow) => row.kind === 'Error')) { this.reportOpen = true; }
    }

    private loadExample(id: string): void {
        this.example = id;
        if (id === 'blank') {
            this.diagram.clear();
            this.fileName = 'diagram.bpmn';
            this.report = null;
            this.setSelection(null);
            this.status = { tone: 'info', text: 'New diagram' };
            this.refreshChrome();
            return;
        }
        const selectedExample: BpmnExample = bpmnExamples.filter((bpmnExample: BpmnExample) => bpmnExample.id === id)[0];
        if (id === 'hotel') {
            const currentDiagram: Diagram = this.diagram;
            currentDiagram.clear();
            currentDiagram.addElements(hotelBookingNodes);
            currentDiagram.addElements(hotelBookingConnectors);
            currentDiagram.nodes.forEach((node: NodeModel) => taskLabelBelowIcon(node));
            currentDiagram.dataBind();
            currentDiagram.clearHistory();
            this.fileName = selectedExample.fileName;
            this.report = {
                title: 'Diagram data',
                fileName: selectedExample.fileName,
                source: 'Syncfusion nodes and connectors',
                status: 'Full',
                rows: [],
                shapes: hotelBookingNodes.length,
                flows: hotelBookingConnectors.length
            };
            this.dirty = false;
            this.setSelection(null);
            currentDiagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 }, canZoomIn: false });
            this.refreshChrome();
            this.status = { tone: 'ok', text: 'Loaded ' + selectedExample.text, file: selectedExample.fileName };
            return;
        }
        this.openBpmn(selectedExample.xml, selectedExample.fileName, selectedExample.xml);
    }

    public onExampleChange(args: ListChangeArgs): void {
        if (args.isInteracted && args.value) { this.loadExample(args.value as string); }
    }

    public openFileDialog(): void {
        // The Open button is the only file picker; the input behind it is created on demand and never added to the page.
        const filePicker: HTMLInputElement = document.createElement('input');
        filePicker.type = 'file';
        filePicker.accept = '.bpmn,.xml';
        filePicker.onchange = (): void => { if (filePicker.files && filePicker.files[0]) { this.onFileChosen(filePicker.files[0]); } };
        filePicker.click();
    }

    private onFileChosen(file: File): void {
        if (!file) { return; }
        this.example = null;
        this.openBpmn(file, file.name);
    }

    public async saveBpmn(): Promise<void> {
        const result: BpmnExportResult = await this.diagram.exportToBpmn({ mode: 'Download', fileName: this.fileName });
        const rows: NoteRow[] = groupNotes(result.diagnostics, false);
        const counts: { shapes: number; flows: number } = this.countShapes(this.diagram);
        this.report = { title: 'Save report', fileName: this.fileName, source: 'BPMN 2.0', status: result.status, rows: rows, shapes: counts.shapes,
            flows: counts.flows };
        if (result.status === 'Failed' || result.status === 'Rejected') {
            this.status = { tone: 'error', text: 'Couldn’t save. ' + (rows[0] ? rows[0].text : ''), file: this.fileName };
            return;
        }
        this.dirty = false;
        this.status = { tone: rows.length ? 'check' : 'ok', file: this.fileName,
            text: 'Saved' + (rows.length ? ' · ' + plural(rows.length, 'note', 'notes') : '') };
    }

    // ----- toolbar -----

    public undo(): void {
        this.diagram.undo();
        this.refreshChrome();
    }

    public redo(): void {
        this.diagram.redo();
        this.refreshChrome();
    }

    public selectTool(): void {
        this.diagram.tool = DiagramTools.Default;
        this.tool = 'select';
    }

    public panTool(): void {
        this.diagram.tool = DiagramTools.ZoomPan;
        this.tool = 'pan';
    }

    public zoomOut(): void {
        this.diagram.zoomTo({ type: 'ZoomOut', zoomFactor: 0.2 });
        this.refreshChrome();
    }

    public zoomIn(): void {
        this.diagram.zoomTo({ type: 'ZoomIn', zoomFactor: 0.2 });
        this.refreshChrome();
    }

    public fitToPage(): void {
        this.diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 } });
        this.refreshChrome();
    }

    public onHistoryChange(): void {
        this.refreshChrome();
        this.dirty = true;
    }

    public onScrollChange(): void {
        this.zoom = Math.round(this.diagram.scrollSettings.currentZoom * 100);
    }

    // ----- selection and context menu -----

    public onSelectionChange(args: ISelectionChangeEventArgs): void {
        if (args.state !== 'Changed') { return; }
        const currentDiagram: Diagram = this.diagram;
        const nodes: Node[] = currentDiagram.selectedItems.nodes as Node[];
        const connectors: Connector[] = currentDiagram.selectedItems.connectors as Connector[];
        const single: Node | Connector = nodes.length + connectors.length === 1 ? (nodes[0] || connectors[0]) : null;
        this.setSelection(single ? describe(single) : null);
    }

    //function context menu click
    public contextMenuClick(args: MenuEventArgs): void {
      const currentDiagram: Diagram = this.diagram;
      if (currentDiagram.selectedItems.nodes.length > 0) {
        let bpmnShape: BpmnShapeModel = currentDiagram.selectedItems.nodes[0].shape as BpmnShapeModel;
        if (args.item.iconCss) {
          if (args.item.iconCss.indexOf('e-adhocs') > -1) {
            bpmnShape.activity.subProcess.adhoc = args.item.id === 'AdhocNone' ? false : true;
          }
          if (args.item.iconCss.indexOf('e-event') > -1) {
            bpmnShape.event.event = (args.item.id as BpmnEvents);
          }
          if (args.item.iconCss.indexOf('e-trigger') > -1) {
            bpmnShape.event.trigger = (args.item.text as BpmnTriggers);
          }
          if (args.item.iconCss.indexOf('e-loop') > -1) {
            let loop: string = (args.item.id === 'LoopNone' as BpmnLoops) ? 'None' : args.item.id;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.loop = loop as BpmnLoops;
            }
            if (bpmnShape.activity.activity === 'SubProcess') {
              bpmnShape.activity.subProcess.loop = loop as BpmnLoops;
            }
          }
          if (args.item.iconCss.indexOf('e-compensation') > -1) {
            let compensation: boolean = (args.item.id === 'CompensationNone') ? false : true;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.compensation = compensation;
            }
            if (bpmnShape.activity.activity === 'SubProcess') {
              bpmnShape.activity.subProcess.compensation = compensation;
            }
          }
          if (args.item.iconCss.indexOf('e-call') > -1) {
            let compensation: boolean = (args.item.id === 'CallNone') ? false : true;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.call = compensation;
            }
          }
          if (args.item.iconCss.indexOf('e-boundry') > -1) {
            let call: string = args.item.id;
            if (args.item.id !== 'Default') {
              call = (args.item.id === 'BoundryEvent') ? 'Event' : 'Call';
            }
            bpmnShape.activity.subProcess.boundary = call as BpmnBoundary;
          }
          if (args.item.iconCss.indexOf('e-data') > -1) {
            let call: string = args.item.id === 'DataObjectNone' ? 'None' : args.item.id;
            bpmnShape.dataObject.type = call as BpmnDataObjects;
          }
          if (args.item.iconCss.indexOf('e-collection') > -1) {
            let call: boolean = (args.item.id === 'Collectioncollection') ? true : false;
            bpmnShape.dataObject.collection = call;
          }
          if (args.item.iconCss.indexOf('e-task') > -1) {
            let task: string = args.item.id === 'TaskNone' ? 'None' : args.item.id;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.type = task as BpmnTasks;
            }
          }
          if (args.item.iconCss.indexOf('e-gate') > -1) {
            let task: string = args.item.id.replace('Gateway', '');
            if (bpmnShape.shape === 'Gateway') {
              bpmnShape.gateway.type = task as BpmnGateways;
            }
          }
        }
        if (args.item.id === 'CollapsedSubProcess' || args.item.id === 'ExpandedSubProcess') {
          if (args.item.id === 'ExpandedSubProcess') {
            bpmnShape.activity.activity = 'SubProcess';
            bpmnShape.activity.subProcess.collapsed = false;
          } else {
            bpmnShape.activity.activity = 'SubProcess';
            bpmnShape.activity.subProcess.collapsed = true;
          }
        }
        currentDiagram.dataBind();
      }
    }

    // Define a function to handle opening the context menu
    public contextMenuOpen(args: DiagramBeforeMenuOpenEventArgs): void {
      const currentDiagram: Diagram = this.diagram;
      let hiddenId: string[] = [];
      if (args.element.className !== 'e-menu-parent e-ul ') {
        hiddenId = ['Adhoc', 'Loop', 'taskCompensation', 'Activity-Type', 'Boundry', 'DataObject',
          'collection', 'DeftCall', 'TriggerResult', 'EventType', 'TaskType', 'GateWay'];
      }

      // Check if nodes are selected
      if (currentDiagram.selectedItems.nodes.length) {
        for (let item of args.items) {
          let bpmnShape: BpmnShapeModel = currentDiagram.selectedItems.nodes[0].shape as BpmnShapeModel;
          if (bpmnShape.shape !== 'DataObject' && bpmnShape.shape !== 'Gateway') {
            if (item.text === 'Ad-Hoc') {
              if (bpmnShape.activity.activity === 'SubProcess') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
            if (item.text === 'Loop' || item.text === 'Compensation' || item.text === 'Activity-Type') {
              if (bpmnShape.shape === 'Activity') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
            if (item.text === 'Boundry') {
              if (bpmnShape.activity.activity === 'SubProcess') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
          }
          if (item.text === 'Data Object') {
            if (bpmnShape.shape === 'DataObject') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Collection') {
            if (bpmnShape.shape === 'DataObject') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Call') {
            if (bpmnShape.shape === 'Activity' && bpmnShape.activity.activity === 'Task') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Trigger Result') {
            if ((bpmnShape.shape === 'Event')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Event Type') {
            if ((bpmnShape.shape === 'Event')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Task Type') {
            if ((bpmnShape.shape === 'Activity')
              && (bpmnShape.activity.activity === 'Task')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'GateWay') {
            if ((bpmnShape.shape === 'Gateway')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (args.parentItem && args.parentItem.id === 'TriggerResult' && bpmnShape.shape === 'Event') {

            if (item.text !== 'None' && (item.text === bpmnShape.event.event || item.text === bpmnShape.event.trigger)) {
              hiddenId.push(item.id);
            }
            if (bpmnShape.event.event === 'Start') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'NonInterruptingStart' || item.text === 'Link') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Compensation' ||
                item.text === 'Error' || item.text === 'None') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'Intermediate') {
              if (item.text === 'Terminate') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'NonInterruptingIntermediate') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Compensation' ||
                item.text === 'Error' || item.text === 'None' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'ThrowingIntermediate') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Timer' || item.text === 'Error' ||
                item.text === 'None' || item.text === 'Pareller' || item.text === 'Conditional') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'End') {
              if (item.text === 'Parallel' || item.text === 'Timer' || item.text === 'Conditional' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
          }
          if (args.parentItem && args.parentItem.id === 'EventType' && bpmnShape.shape === 'Event') {
            if (item.text === bpmnShape.event.event) {
              hiddenId.push(item.id);
            }
          }
        }
      }
      args.hiddenItems = hiddenId;
    }

    // ----- properties panel edits -----

    private selected(): Node | Connector {
        const currentDiagram: Diagram = this.diagram;
        return (currentDiagram.selectedItems.nodes[0] || currentDiagram.selectedItems.connectors[0]) as Node | Connector;
    }

    public update(change: (element: Node | Connector) => void): void {
        const element: Node | Connector = this.selected();
        if (!element) { return; }
        change(element);
        this.diagram.dataBind();
        this.setSelection(describe(element));
    }

    public setName(value: string): void {
        this.update((element: Node | Connector) => {
            if (element instanceof Node && element.shape.type === 'SwimLane') {
                (element.shape as SwimLaneModel).header.annotation.content = value;
            } else if (element.annotations && element.annotations.length) {
                element.annotations[0].content = value;
            } else if (value) {
                this.diagram.addLabels(element, [{ content: value }]);
            }
        });
    }

    private setShape(patch: (shape: BpmnShapeModel) => void): void {
        this.update((element: Node | Connector) => { patch((element as Node).shape as BpmnShapeModel); });
    }

    public setTaskType(args: ListChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => { shape.activity.task.type = args.value as never; });
    }

    public setLoop(args: ListChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => {
            (shape.activity.activity === 'Task' ? shape.activity.task : shape.activity.subProcess).loop = args.value as never;
        });
    }

    public setCompensation(args: CheckChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => {
            (shape.activity.activity === 'Task' ? shape.activity.task : shape.activity.subProcess).compensation = args.checked;
        });
    }

    public setEventType(args: ListChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => { shape.event.event = args.value as never; });
    }

    public setTrigger(args: ListChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => { shape.event.trigger = args.value as never; });
    }

    public setGatewayType(args: ListChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => { shape.gateway.type = args.value as never; });
    }

    public setCollection(args: CheckChangeArgs): void {
        this.setShape((shape: BpmnShapeModel) => { shape.dataObject.collection = args.checked; });
    }

    public setSequence(args: ListChangeArgs): void {
        this.update((element: Node | Connector) => {
            ((element as Connector).shape as { sequence?: string }).sequence = args.value as string;
        });
    }

    // ----- dropped files and the report -----

    public onCanvasDragOver(event: DragEvent): void {
        if (event.dataTransfer.types.indexOf('Files') >= 0) { event.preventDefault(); }
    }

    public onCanvasDrop(event: DragEvent): void {
        const file: File = event.dataTransfer.files && event.dataTransfer.files[0];
        if (file && /\.(bpmn|xml)$/i.test(file.name)) {
            event.preventDefault();
            this.onFileChosen(file);
        }
    }

    public openReport(): void {
        this.reportOpen = true;
    }

    public closeReport(): void {
        this.reportOpen = false;
    }

    public get reportHasError(): boolean {
        return !!this.report && this.report.rows.some((row: NoteRow) => row.kind === 'Error');
    }

    public get reportTone(): string {
        return this.reportHasError ? 'error' : this.report.status === 'Partial' ? 'check' : 'ok';
    }

    public get reportSummary(): string {
        return this.report.status === 'Partial' ? 'Some content couldn’t be brought in. It’s listed below.' :
            this.reportHasError ? 'This didn’t complete.' :
                this.report.title === 'Import report' ? 'Nothing in the file was dropped.' : 'The file was written.';
    }

    public noteChipText(row: NoteRow): string {
        return row.kind === 'Kept' ? 'Kept' : row.kind === 'Error' ? 'Error' : 'Check';
    }

    public noteCodeText(row: NoteRow): string {
        return row.code + (row.ids.length ? ' · ' + row.ids.slice(0, 3).join(', ') + (row.ids.length > 3 ? ' …' : '') : '');
    }

    public canShowElement(row: NoteRow): boolean {
        return row.kind === 'Check' && row.ids.length > 0 && this.report.title === 'Import report';
    }

    public showElement(semanticId: string): void {
        const currentDiagram: Diagram = this.diagram;
        const info: { idMap?: { [id: string]: string } } = ((currentDiagram.addInfo || {}) as { bpmn?: object }).bpmn || {};
        const target: Node | Connector = (currentDiagram.nameTable[(info.idMap && info.idMap[semanticId]) || 'bpmnI_' + semanticId] ||
            currentDiagram.nameTable[semanticId]) as Node | Connector;
        if (!target) { return; }
        this.reportOpen = false;
        currentDiagram.select([target]);
        currentDiagram.bringIntoView(target.wrapper.bounds);
    }

    public get statusIcon(): string {
        return this.status.tone === 'ok' ? 'e-circle-check' : this.status.tone === 'error' ? 'e-warning' : 'e-circle-info';
    }

    public get exampleSourceNote(): boolean {
        return !!this.report && this.report.title === 'Import report' && this.status.tone !== 'error';
    }
}
