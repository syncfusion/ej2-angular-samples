import {
    WorkflowConnection,
    WorkflowCustomStepDefinitionModel,
    WorkflowDefinition,
    WorkflowInputFieldModel,
    WorkflowStep,
    WorkflowStepPaletteSettingsModel
} from '@syncfusion/ej2-workflow-designer';


/**
 * Workflows for the Step types, Validation, Execution and events, Approvals, Governance,
 * Webhook trigger and Read-only viewer samples. Prop names follow the package's validator
 * and execution code (see README, "Step props").
 */

export const DEMO_API: string = 'https://api.example.com';

/** The single AI service endpoint used by every AI step in these samples. */
export const AI_SERVER_URL: string = 'https://ai-samples-server-f5hta2h9g5aqhcfg.southindia-01.azurewebsites.net/api/workflow-designer';


/** Order alert workflow used by Validation (in a broken copy) and by Execution and events. */
export const orderAlert: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "Start",
            "stepType": "ManualTrigger",
            "label": "Check orders",
            "customProps": {},
            "position": {
                "x": 100,
                "y": 300
            }
        },
        {
            "id": "GetOrders",
            "stepType": "ApiRequest",
            "label": "Get today’s orders",
            "props": {
                "method": "GET",
                "url": "https://dummyjson.com/carts?limit=10&select=id,total"
            },
            "customProps": {},
            "position": {
                "x": 250,
                "y": 300
            }
        },
        {
            "id": "LargeOnly",
            "stepType": "Filter",
            "label": "Orders over $1,000",
            "props": {
                "itemsPath": "$.nodes[\"GetOrders\"].response.body.carts",
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.loop.currentItem.total}}",
                        "valueType": "Number",
                        "operator": "GreaterThan",
                        "value": 1000
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 400,
                "y": 300
            }
        },
        {
            "id": "AnyLarge",
            "stepType": "Condition",
            "label": "Any large orders?",
            "props": {
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.nodes[\"LargeOnly\"].response}}",
                        "valueType": "Array",
                        "operator": "IsNotEmpty"
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 560,
                "y": 300
            }
        },
        {
            "id": "Biggest",
            "stepType": "Sort",
            "label": "Biggest first",
            "props": {
                "itemsPath": "$.nodes[\"LargeOnly\"].response",
                "sortBy": "total",
                "sortDirection": "Descending"
            },
            "customProps": {},
            "position": {
                "x": 735,
                "y": 170
            }
        },
        {
            "id": "Report",
            "stepType": "Formatter",
            "label": "Build the report",
            "props": {
                "inputSource": "PreviousStep",
                "format": "Table"
            },
            "customProps": {},
            "position": {
                "x": 905,
                "y": 170
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "AlertSales",
            "stepType": "Notify",
            "label": "Alert the sales team",
            "props": {
                "channel": "Slack",
                "channelId": "#sales",
                "subject": "Large orders today",
                "message": "{{$.nodes[\"Report\"].response}}"
            },
            "customProps": {},
            "position": {
                "x": 1067.1599618908022,
                "y": 170
            }
        },
        {
            "id": "NoLarge",
            "stepType": "End",
            "label": "No large orders",
            "props": {
                "endMessage": "No large orders today."
            },
            "customProps": {},
            "position": {
                "x": 735,
                "y": 425
            }
        },
        {
            "id": "Done",
            "stepType": "End",
            "label": "Done",
            "props": {
                "endMessage": "Order check finished."
            },
            "customProps": {},
            "position": {
                "x": 1225,
                "y": 170
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c1",
            "sourceStepId": "Start",
            "targetStepId": "GetOrders",
            "targetPort": "input"
        },
        {
            "id": "c2",
            "sourceStepId": "GetOrders",
            "targetStepId": "LargeOnly",
            "targetPort": "input"
        },
        {
            "id": "c3",
            "sourceStepId": "LargeOnly",
            "targetStepId": "AnyLarge",
            "targetPort": "input"
        },
        {
            "id": "c4",
            "sourceStepId": "AnyLarge",
            "targetStepId": "Biggest",
            "sourcePort": "true",
            "targetPort": "input"
        },
        {
            "id": "c5",
            "sourceStepId": "Biggest",
            "targetStepId": "Report",
            "targetPort": "input"
        },
        {
            "id": "c6",
            "sourceStepId": "Report",
            "targetStepId": "AlertSales",
            "targetPort": "input"
        },
        {
            "id": "c7",
            "sourceStepId": "AlertSales",
            "targetStepId": "Done",
            "targetPort": "input"
        },
        {
            "id": "c8",
            "sourceStepId": "AnyLarge",
            "targetStepId": "NoLarge",
            "sourcePort": "false",
            "targetPort": "input"
        }
    ],
    "stickyNotes": [],
    "id": "order-alert",
    "name": "Large order alert"
};


/** The order alert with mistakes (empty URL, missing operator, missing channel, orphan step) for the Validation sample to find. */
const brokenOrderAlertSource: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "Start",
            "stepType": "ManualTrigger",
            "label": "Check orders",
            "customProps": {},
            "position": {
                "x": 90,
                "y": 274.513916015625
            }
        },
        {
            "id": "GetOrders",
            "stepType": "ApiRequest",
            "label": "Get today’s orders",
            "props": {
                "method": "GET"
            },
            "customProps": {},
            "position": {
                "x": 243.6879653700266,
                "y": 274.5541620113672
            }
        },
        {
            "id": "LargeOnly",
            "stepType": "Filter",
            "label": "Orders over $1,000",
            "props": {
                "itemsPath": "$.nodes[\"GetOrders\"].response.body.carts",
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.loop.currentItem.total}}",
                        "valueType": "Number",
                        "value": 1000
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 380,
                "y": 274.513916015625
            }
        },
        {
            "id": "AnyLarge",
            "stepType": "Condition",
            "label": "Any large orders?",
            "props": {
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.nodes[\"LargeOnly\"].response}}",
                        "valueType": "Array",
                        "operator": "IsNotEmpty"
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 523.0352459326623,
                "y": 274.5491619482873
            }
        },
        {
            "id": "Biggest",
            "stepType": "Sort",
            "label": "Biggest first",
            "props": {
                "itemsPath": "$.nodes[\"LargeOnly\"].response",
                "sortBy": "total",
                "sortDirection": "Descending"
            },
            "customProps": {},
            "position": {
                "x": 685,
                "y": 194.513916015625
            }
        },
        {
            "id": "Report",
            "stepType": "Formatter",
            "label": "Build the report",
            "props": {
                "inputSource": "PreviousStep",
                "format": "Table"
            },
            "customProps": {},
            "position": {
                "x": 845,
                "y": 274.513916015625
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "AlertSales",
            "stepType": "Notify",
            "label": "Alert the sales team",
            "props": {
                "channel": "Slack",
                "subject": "Large orders today",
                "message": "{{$.nodes[\"Report\"].response}}"
            },
            "customProps": {},
            "position": {
                "x": 1005,
                "y": 274.513916015625
            }
        },
        {
            "id": "NoLarge",
            "stepType": "End",
            "label": "No large orders",
            "props": {
                "endMessage": "No large orders today."
            },
            "customProps": {},
            "position": {
                "x": 685,
                "y": 354.513916015625
            }
        },
        {
            "id": "Done",
            "stepType": "End",
            "label": "Done",
            "props": {
                "endMessage": "Order check finished."
            },
            "customProps": {},
            "position": {
                "x": 1160,
                "y": 274.513916015625
            }
        },
        {
            "id": "Archive",
            "stepType": "Notify",
            "label": "Archive the report",
            "props": {
                "channel": "Email",
                "to": "john.doe@gmail.com",
                "message": "Report archived."
            },
            "customProps": {},
            "position": {
                "x": 1040,
                "y": 470
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c1",
            "sourceStepId": "Start",
            "targetStepId": "GetOrders",
            "targetPort": "input"
        },
        {
            "id": "c2",
            "sourceStepId": "GetOrders",
            "targetStepId": "LargeOnly",
            "targetPort": "input"
        },
        {
            "id": "c3",
            "sourceStepId": "LargeOnly",
            "targetStepId": "AnyLarge",
            "targetPort": "input"
        },
        {
            "id": "c4",
            "sourceStepId": "AnyLarge",
            "targetStepId": "Biggest",
            "sourcePort": "true",
            "targetPort": "input"
        },
        {
            "id": "c5",
            "sourceStepId": "Biggest",
            "targetStepId": "Report",
            "targetPort": "input"
        },
        {
            "id": "c6",
            "sourceStepId": "Report",
            "targetStepId": "AlertSales",
            "targetPort": "input"
        },
        {
            "id": "c7",
            "sourceStepId": "AlertSales",
            "targetStepId": "Done",
            "targetPort": "input"
        },
        {
            "id": "c8",
            "sourceStepId": "AnyLarge",
            "targetStepId": "NoLarge",
            "sourcePort": "false",
            "targetPort": "input"
        }
    ],
    "stickyNotes": [],
    "id": "order-alert-broken",
    "name": "Large order alert (needs fixing)"
};

export function brokenOrderAlert(): WorkflowDefinition {
    return JSON.parse(JSON.stringify(brokenOrderAlertSource));
}


/** Order webhook, used by the Webhook trigger sample. */
export const orderWebhook: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'order-webhook', name: 'New order webhook',
    workflowSteps: [
        { id: 'OrderCreated', stepType: 'WebhookTrigger', label: 'Order created', position: { x: 100, y: 200 },
            props: { method: 'POST', path: '/orders/created', authMode: 'None' } },
        { id: 'ByRegion', stepType: 'Switch', label: 'Route by Region', position: { x: 330, y: 200 },
            props: { defaultBranch: 'other', branches: [
                { branchName: 'europe', condition: { field: '{{$.nodes["OrderCreated"].response.region}}', valueType: 'String', operator: 'Equal', value: 'EU' } },
                { branchName: 'americas', condition: { field: '{{$.nodes["OrderCreated"].response.region}}', valueType: 'String', operator: 'Equal', value: 'US' } }
            ] } },
        { id: 'TellEurope', stepType: 'Notify', label: 'Tell the Europe team', position: { x: 560, y: 80 },
            props: { channel: 'Teams', channelId: 'orders-europe', message: 'New order {{$.nodes["OrderCreated"].response.orderId}} for {{$.nodes["OrderCreated"].response.total}}' } },
        { id: 'TellAmericas', stepType: 'Notify', label: 'Tell the Americas team', position: { x: 560, y: 200 },
            props: { channel: 'Teams', channelId: 'orders-americas', message: 'New order {{$.nodes["OrderCreated"].response.orderId}} for {{$.nodes["OrderCreated"].response.total}}' } },
        { id: 'TellOps', stepType: 'Notify', label: 'Tell operations', position: { x: 560, y: 320 },
            props: { channel: 'Email', to: 'emily.carter@gmail.com', subject: 'Order from another region', message: 'Order {{$.nodes["OrderCreated"].response.orderId}} from {{$.nodes["OrderCreated"].response.region}}' } },
        { id: 'Done', stepType: 'End', label: 'Done', position: { x: 790, y: 200 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'OrderCreated', targetStepId: 'ByRegion' },
        { id: 'c2', sourceStepId: 'ByRegion', sourcePort: 'europe', targetStepId: 'TellEurope' },
        { id: 'c3', sourceStepId: 'ByRegion', sourcePort: 'americas', targetStepId: 'TellAmericas' },
        { id: 'c4', sourceStepId: 'ByRegion', sourcePort: 'other', targetStepId: 'TellOps' },
        { id: 'c5', sourceStepId: 'TellEurope', targetStepId: 'Done' },
        { id: 'c6', sourceStepId: 'TellAmericas', targetStepId: 'Done' },
        { id: 'c7', sourceStepId: 'TellOps', targetStepId: 'Done' }
    ]
};


/** Workflows for Error handling, Host actions, Credentials and Request allow-list. */

/**
 * Invoice sync: a flaky CRM call retried up to three times, and an invoice request whose failure
 * is routed to an `error` port instead of ending the run.
 */

/** New-customer onboarding: Custom steps run the application's own actions. */
export const onboarding: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'customer-onboarding', name: 'Customer onboarding',
    workflowSteps: [
        { id: 'NewCustomer', stepType: 'FormInputTrigger', label: 'New customer', position: { x: 100, y: 200 },
            props: { formTitle: 'Customer Onboarding Request', fields: [
                { name: 'company', label: 'Company', type: 'TextBox', required: true, defaultValue: 'Northwind Traders' },
                { name: 'contact', label: 'Contact email', type: 'Email', required: true, defaultValue: 'michael.brown@gmail.com' },
                { name: 'plan', label: 'Plan', type: 'DropDown', required: true, defaultValue: 'business',
                    options: [{ label: 'Starter', value: 'starter' }, { label: 'Business', value: 'business' }, { label: 'Enterprise', value: 'enterprise' }] }
            ] } },
        { id: 'CreateAccount', stepType: 'Custom', label: 'Create the Account', customStepId: 'accounts.create', customProps: { description: 'Creates a customer account and returns its id.', iconCss: 'e-icons e-user' },
            position: { x: 330, y: 200 },
            props: { actionType: 'accounts.create', input: { company: '{{$.nodes["NewCustomer"].response.company}}', plan: '{{$.nodes["NewCustomer"].response.plan}}' } } },
        { id: 'CreateWorkspace', stepType: 'Custom', label: 'Create the Workspace', customStepId: 'workspaces.create', customProps: { description: 'Sets up a workspace for an account and returns its URL.', iconCss: 'e-icons e-table' },
            position: { x: 560, y: 200 },
            props: { actionType: 'workspaces.create', input: { accountId: '{{$.nodes["CreateAccount"].response.accountId}}' } } },
        { id: 'Welcome', stepType: 'Notify', label: 'Send the welcome email', position: { x: 790, y: 200 },
            props: { channel: 'Email', to: '{{$.nodes["NewCustomer"].response.contact}}', subject: 'Welcome to Contoso Cloud',
                message: 'Your workspace is ready: {{$.nodes["CreateWorkspace"].response.url}}' } },
        { id: 'Done', stepType: 'End', label: 'Done', position: { x: 1020, y: 200 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'NewCustomer', targetStepId: 'CreateAccount' },
        { id: 'c2', sourceStepId: 'CreateAccount', targetStepId: 'CreateWorkspace' },
        { id: 'c3', sourceStepId: 'CreateWorkspace', targetStepId: 'Welcome' },
        { id: 'c4', sourceStepId: 'Welcome', targetStepId: 'Done' }
    ]
};





/** Workflows for Data mapping, Delays and schedules, and Forms. */



/**
 * Delays and schedules: a stand-up reminder that fires on a schedule, waits, then sends a follow-up.
 * `startDateTime` is set when the sample loads, so the first run fires within seconds.
 */
export function standupReminder(startDateTime: string, intervalMinutes: number = 1, delaySeconds: number = 5): WorkflowDefinition {
    return {
        schemaVersion: '1.0', id: 'standup-reminder', name: 'Stand-up reminder',
        workflowSteps: [
            { id: 'EveryMinute', stepType: 'ScheduledTrigger', label: 'Every minute', position: { x: 100, y: 200 },
                props: { scheduleType: 'Recurring', startDateTime: startDateTime, interval: intervalMinutes, intervalUnit: 'Minutes', timeZone: 'UTC' } },
            { id: 'Remind', stepType: 'Notify', label: 'Post the reminder', position: { x: 330, y: 200 },
                props: { channel: 'Slack', channelId: '#team', message: 'Stand-up starts in 5 minutes.' } },
            { id: 'Wait', stepType: 'Delay', label: 'Wait ' + delaySeconds + ' seconds', position: { x: 560, y: 200 },
                props: { delayType: 'Fixed', duration: delaySeconds, timeUnit: 'Seconds' } },
            { id: 'FollowUp', stepType: 'Notify', label: 'Post the meeting link', position: { x: 790, y: 200 },
                props: { channel: 'Slack', channelId: '#team', message: 'Stand-up is starting: https://meet.example.com/standup' } },
            { id: 'Done', stepType: 'End', label: 'Done', position: { x: 1020, y: 200 } }
        ],
        workflowConnections: [
            { id: 'c1', sourceStepId: 'EveryMinute', targetStepId: 'Remind' },
            { id: 'c2', sourceStepId: 'Remind', targetStepId: 'Wait' },
            { id: 'c3', sourceStepId: 'Wait', targetStepId: 'FollowUp' },
            { id: 'c4', sourceStepId: 'FollowUp', targetStepId: 'Done' }
        ]
    };
}

/** Forms: an event registration form with each field type, routed by ticket type. */
export const eventRegistration: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'event-registration', name: 'Event registration',
    workflowSteps: [
        { id: 'Register', stepType: 'FormInputTrigger', label: 'Registration form', position: { x: 100, y: 220 },
            props: { formTitle: 'Annual Conference Registration', fields: [
                { name: 'fullName', label: 'Full name', type: 'TextBox', required: true, defaultValue: 'Sam Okafor' },
                { name: 'email', label: 'Email', type: 'Email', required: true, defaultValue: 'sarah.wilson@gmail.com' },
                { name: 'ticket', label: 'Ticket', type: 'RadioButton', required: true, defaultValue: 'workshop',
                    options: [{ label: 'Conference only', value: 'conference' }, { label: 'Conference + workshop', value: 'workshop' }] },
                { name: 'arrival', label: 'Arrival date', type: 'Date', required: true, defaultValue: '2026-12-02' },
                { name: 'guests', label: 'Guests', type: 'Number', defaultValue: 0 },
                { name: 'diet', label: 'Dietary needs', type: 'CheckBoxes',
                    options: [{ label: 'Vegetarian', value: 'vegetarian' }, { label: 'Vegan', value: 'vegan' }, { label: 'Gluten-free', value: 'gluten-free' }] },
                { name: 'tShirt', label: 'T-shirt size', type: 'DropDown', defaultValue: 'M',
                    options: [{ label: 'S', value: 'S' }, { label: 'M', value: 'M' }, { label: 'L', value: 'L' }, { label: 'XL', value: 'XL' }] },
                { name: 'notes', label: 'Anything else?', type: 'TextArea' }
            ] } },
        { id: 'ByTicket', stepType: 'Switch', label: 'Route by Ticket', position: { x: 330, y: 220 },
            props: { defaultBranch: 'conference', branches: [
                { branchName: 'workshop', condition: { field: '{{$.nodes["Register"].response.ticket}}', valueType: 'String', operator: 'Equal', value: 'workshop' } }
            ] } },
        { id: 'WorkshopEmail', stepType: 'Notify', label: 'Confirm with workshop details', position: { x: 560, y: 120 },
            props: { channel: 'Email', to: '{{$.nodes["Register"].response.email}}', subject: 'You’re registered, including the workshop',
                message: 'Hi {{$.nodes["Register"].response.fullName}}, see you on {{$.nodes["Register"].response.arrival}}. Your T-shirt: {{$.nodes["Register"].response.tShirt}}.' } },
        { id: 'ConferenceEmail', stepType: 'Notify', label: 'Confirm the conference', position: { x: 560, y: 320 },
            props: { channel: 'Email', to: '{{$.nodes["Register"].response.email}}', subject: 'You’re registered',
                message: 'Hi {{$.nodes["Register"].response.fullName}}, see you on {{$.nodes["Register"].response.arrival}}.' } },
        { id: 'Done', stepType: 'End', label: 'Done', position: { x: 790, y: 220 } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Register', targetStepId: 'ByTicket' },
        { id: 'c2', sourceStepId: 'ByTicket', sourcePort: 'workshop', targetStepId: 'WorkshopEmail' },
        { id: 'c3', sourceStepId: 'ByTicket', sourcePort: 'conference', targetStepId: 'ConferenceEmail' },
        { id: 'c4', sourceStepId: 'WorkshopEmail', targetStepId: 'Done' },
        { id: 'c5', sourceStepId: 'ConferenceEmail', targetStepId: 'Done' }
    ]
};


/**
 * Workflows for the sample browser that explain themselves with sticky notes, and call free public APIs through the
 * built-in API Request step (no API code in the samples).
 *
 * Public APIs used (no key, CORS enabled):
 * - dummyjson.com: product catalogue (arrays for Filter, Sort and Loop; prices for Set Variable).
 * - jsonplaceholder.typicode.com: accepts POST requests and echoes the created record.
 * - httpbin.org: echoes the headers and body it received, so a sample can show what was sent.
 */
export const DUMMYJSON: string = 'https://dummyjson.com';
export const JSONPLACEHOLDER: string = 'https://jsonplaceholder.typicode.com';
export const HTTPBIN: string = 'https://httpbin.org';

export interface StickyNote { id: string; content: string; position: { x: number; y: number }; size: { width: number; height: number }; style?: { fill: string }; }

/** Light, low-saturation note backgrounds that keep dark text readable. */
export const NOTE_COLORS: { [name: string]: string } = {
    sky: '#e0f2fe', lavender: '#ede9fe', mint: '#dcfce7', amber: '#fef3c7', rose: '#fce7f3', aqua: '#cffafe'
};

/** A sticky note on the canvas, positioned by its top-left corner. */
export function note(id: string, content: string, left: number, top: number, width: number, height: number, color: string = 'sky'): StickyNote {
    return { id: id, content: content, position: { x: left + width / 2, y: top + height / 2 }, size: { width: width, height: height }, style: { fill: NOTE_COLORS[color] || color } };
}

/** A copy of a workflow with sticky notes added. */
export function withNotes(workflow: WorkflowDefinition, notes: StickyNote[]): WorkflowDefinition {
    const copy: WorkflowDefinition = JSON.parse(JSON.stringify(workflow));
    (copy as { stickyNotes?: StickyNote[] }).stickyNotes = ((copy as { stickyNotes?: StickyNote[] }).stickyNotes || []).concat(notes);
    return copy;
}

const PRODUCTS_URL: string = DUMMYJSON + '/products?limit=12&select=title,price,rating,stock,category';

/* ===================================================================== Step types: all 18, each explained */

const COL = (columnIndex: number): number => 120 + columnIndex * 230;
const ROW_A: number = 300;
const ROW_B: number = 560;
const ROW_C: number = 800;

export const allStepTypes: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "RunNow",
            "stepType": "ManualTrigger",
            "label": "Run now",
            "customProps": {},
            "position": {
                "x": 102.00149447526933,
                "y": 336.0164392279627
            }
        },
        {
            "id": "Morning",
            "stepType": "ScheduledTrigger",
            "label": "Every 2 minutes",
            "props": {
                "scheduleType": "Cron",
                "cronExpression": "*/2 * * * *",
                "timeZone": "UTC"
            },
            "customProps": {},
            "position": {
                "x": 101,
                "y": 455
            }
        },
        {
            "id": "StockEvent",
            "stepType": "WebhookTrigger",
            "label": "Stock event",
            "props": {
                "method": "POST",
                "path": "/stock-events",
                "authMode": "None"
            },
            "customProps": {},
            "position": {
                "x": 101,
                "y": 585
            }
        },
        {
            "id": "AskReview",
            "stepType": "FormInputTrigger",
            "label": "Request a review",
            "props": {
                "formTitle": "Restock Review Request",
                "fields": [
                    {
                        "name": "buyer",
                        "label": "Buyer email",
                        "type": "Email",
                        "required": true,
                        "defaultValue": "david.miller@gmail.com"
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 102.00298895053866,
                "y": 702.9910331483841
            }
        },
        {
            "id": "GetProducts",
            "stepType": "ApiRequest",
            "label": "Get products",
            "props": {
                "method": "GET",
                "url": "https://dummyjson.com/products?limit=12&select=title,price,rating,stock,category",
                "headers": [
                    {
                        "key": "Accept",
                        "value": "application/json"
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 245.97459392042146,
                "y": 502.00597790107736
            }
        },
        {
            "id": "LowStock",
            "stepType": "Filter",
            "label": "Low stock only",
            "props": {
                "itemsPath": "$.nodes[\"GetProducts\"].response.body.products",
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.loop.currentItem.stock}}",
                        "valueType": "Number",
                        "operator": "LessThan",
                        "value": 60
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 372.95068231611225,
                "y": 502.0089668516159
            }
        },
        {
            "id": "ByRating",
            "stepType": "Sort",
            "label": "Best rated first",
            "props": {
                "itemsPath": "$.nodes[\"LowStock\"].response",
                "sortBy": "rating",
                "sortDirection": "Descending"
            },
            "customProps": {},
            "position": {
                "x": 497.92527623653365,
                "y": 502.00448342580796
            }
        },
        {
            "id": "EachProduct",
            "stepType": "Loop",
            "label": "Each product",
            "props": {
                "itemsPath": "$.nodes[\"ByRating\"].response",
                "maxIterations": 10
            },
            "customProps": {},
            "position": {
                "x": 625.8953867311471,
                "y": 502.00448342580796
            }
        },
        {
            "id": "RestockLine",
            "stepType": "Formatter",
            "label": "Restock line",
            "props": {
                "inputSource": "ContextPath",
                "sourcePath": "{{$.loop.currentItem}}",
                "format": "Text"
            },
            "customProps": {},
            "position": {
                "x": 802.9408602686472,
                "y": 331.1688717962651
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "Budget",
            "stepType": "SetVariable",
            "label": "Restock budget",
            "props": {
                "variables": [
                    {
                        "variableName": "budget",
                        "isMathOperation": true,
                        "firstValue": "{{$.nodes[\"ByRating\"].response[0].price}}",
                        "operator": "Multiply",
                        "secondValue": 20
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 744.7213896235412,
                "y": 674.3383871068834
            }
        },
        {
            "id": "BigSpend",
            "stepType": "Condition",
            "label": "Budget over 500?",
            "props": {
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.nodes[\"Budget\"].response.budget}}",
                        "valueType": "Number",
                        "operator": "GreaterThan",
                        "value": 500
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 857.6900056428854,
                "y": 513.9506823161122
            }
        },
        {
            "id": "ManagerOk",
            "stepType": "Approve",
            "label": "Manager approval",
            "props": {
                "reviewers": [
                    {
                        "type": "Role",
                        "value": "Purchasing manager"
                    }
                ],
                "requestMessage": "Approve a restock budget of {{$.nodes[\"Budget\"].response.budget}}?",
                "requestFields": [
                    {
                        "label": "Top product",
                        "value": "{{$.nodes[\"ByRating\"].response[0].title}}"
                    },
                    {
                        "label": "Budget",
                        "value": "{{$.nodes[\"Budget\"].response.budget}}"
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 980.361866552571,
                "y": 450
            }
        },
        {
            "id": "Summarize",
            "stepType": "AI",
            "label": "Summarize for the buyer",
            "props": {
                "prompt": "Write two sentences for a buyer: these products are low on stock {{$.nodes[\"ByRating\"].response}}. The approved budget is {{$.nodes[\"Budget\"].response.budget}}.",
                "outputFormat": "Text",
                "serverUrl": "https://ai-samples-server-f5hta2h9g5aqhcfg.southindia-01.azurewebsites.net/api/workflow-designer",
                "systemPrompt": "You write short, plain business summaries.",
                "timeoutSeconds": 30,
                "memoryEnabled": false
            },
            "customProps": {},
            "position": {
                "x": 1104.4641288472494,
                "y": 332.57899241301976
            }
        },
        {
            "id": "Report",
            "stepType": "Formatter",
            "label": "Format the summary",
            "props": {
                "inputSource": "ContextPath",
                "sourcePath": "{{$.nodes[\"Summarize\"].response}}",
                "format": "Markdown"
            },
            "customProps": {},
            "position": {
                "x": 1265.9743767009363,
                "y": 332.57899241301976
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "EmailBuyer",
            "stepType": "Notify",
            "label": "Email the buyer",
            "props": {
                "channel": "Email",
                "to": "olivia.taylor@gmail.com",
                "subject": "Restock plan approved",
                "message": "{{$.nodes[\"Report\"].response}}"
            },
            "customProps": {},
            "position": {
                "x": 1421.7698508085236,
                "y": 333.0119558021547
            }
        },
        {
            "id": "ByCategory",
            "stepType": "Switch",
            "label": "Which category?",
            "props": {
                "defaultBranch": "other",
                "branches": [
                    {
                        "branchName": "beauty",
                        "condition": {
                            "field": "{{$.nodes[\"ByRating\"].response[0].category}}",
                            "valueType": "String",
                            "operator": "Equal",
                            "value": "beauty"
                        }
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 981.0102441074001,
                "y": 670.922287285995
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "Cooldown",
            "stepType": "Delay",
            "label": "Wait 5 seconds",
            "props": {
                "delayType": "Fixed",
                "duration": 5,
                "timeUnit": "Seconds"
            },
            "customProps": {},
            "position": {
                "x": 1269.8505524730674,
                "y": 601.6767230092579
            }
        },
        {
            "id": "CreatePO",
            "stepType": "Custom",
            "label": "Create Purchase Order",
            "props": {
                "actionType": "purchasing.createOrder",
                "input": {
                    "sku": "{{$.nodes[\"ByRating\"].response[0].title}}",
                    "quantity": 20,
                    "budget": "{{$.nodes[\"Budget\"].response.budget}}"
                }
            },
            "customStepId": "purchasing.createOrder",
            "customProps": {
                "description": "Raises a purchase order for a product.",
                "iconCss": "e-icons e-file-document"
            },
            "position": {
                "x": 1274.7608839569077,
                "y": 725.8894088300698
            }
        },
        {
            "id": "Deferred",
            "stepType": "End",
            "label": "Deferred",
            "props": {
                "endMessage": "Beauty restock deferred."
            },
            "customProps": {},
            "position": {
                "x": 1566.9611436429973,
                "y": 601.9461988903042
            }
        },
        {
            "id": "Done",
            "stepType": "End",
            "label": "Done",
            "props": {
                "endMessage": "Restock review finished."
            },
            "customProps": {},
            "position": {
                "x": 1565.4876135051622,
                "y": 478.0593507613205
            }
        },
        {
            "id": "Done_2",
            "stepType": "End",
            "label": "Done",
            "props": {
                "endMessage": "Restock review finished."
            },
            "customProps": {},
            "position": {
                "x": 1563.7504226300225,
                "y": 333.09265746669837
            }
        },
        {
            "id": "Done_3",
            "stepType": "End",
            "label": "Done",
            "props": {
                "endMessage": "Restock review finished."
            },
            "customProps": {},
            "position": {
                "x": 1565.962638118267,
                "y": 725.9178038601871
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c1",
            "sourceStepId": "RunNow",
            "targetStepId": "GetProducts",
            "targetPort": "input"
        },
        {
            "id": "c2",
            "sourceStepId": "Morning",
            "targetStepId": "GetProducts",
            "targetPort": "input"
        },
        {
            "id": "c3",
            "sourceStepId": "StockEvent",
            "targetStepId": "GetProducts",
            "targetPort": "input"
        },
        {
            "id": "c4",
            "sourceStepId": "AskReview",
            "targetStepId": "GetProducts",
            "targetPort": "input"
        },
        {
            "id": "c5",
            "sourceStepId": "GetProducts",
            "targetStepId": "LowStock",
            "targetPort": "input"
        },
        {
            "id": "c6",
            "sourceStepId": "LowStock",
            "targetStepId": "ByRating",
            "targetPort": "input"
        },
        {
            "id": "c7",
            "sourceStepId": "ByRating",
            "targetStepId": "EachProduct",
            "targetPort": "input"
        },
        {
            "id": "c8",
            "sourceStepId": "EachProduct",
            "targetStepId": "RestockLine",
            "sourcePort": "loop",
            "targetPort": "input"
        },
        {
            "id": "c9",
            "sourceStepId": "EachProduct",
            "targetStepId": "Budget",
            "sourcePort": "done",
            "targetPort": "input"
        },
        {
            "id": "c10",
            "sourceStepId": "Budget",
            "targetStepId": "BigSpend",
            "targetPort": "input"
        },
        {
            "id": "c11",
            "sourceStepId": "BigSpend",
            "targetStepId": "ManagerOk",
            "sourcePort": "true",
            "targetPort": "input"
        },
        {
            "id": "c12",
            "sourceStepId": "BigSpend",
            "targetStepId": "ByCategory",
            "sourcePort": "false",
            "targetPort": "input"
        },
        {
            "id": "c13",
            "sourceStepId": "ManagerOk",
            "targetStepId": "Summarize",
            "sourcePort": "approved",
            "targetPort": "input"
        },
        {
            "id": "c14",
            "sourceStepId": "ManagerOk",
            "targetStepId": "Done",
            "sourcePort": "declined",
            "targetPort": "input"
        },
        {
            "id": "c15",
            "sourceStepId": "Summarize",
            "targetStepId": "Report",
            "targetPort": "input"
        },
        {
            "id": "c16",
            "sourceStepId": "Report",
            "targetStepId": "EmailBuyer",
            "targetPort": "input"
        },
        {
            "id": "c17",
            "sourceStepId": "EmailBuyer",
            "targetStepId": "Done_2",
            "targetPort": "input"
        },
        {
            "id": "c18",
            "sourceStepId": "ByCategory",
            "targetStepId": "Cooldown",
            "sourcePort": "beauty",
            "targetPort": "input"
        },
        {
            "id": "c19",
            "sourceStepId": "ByCategory",
            "targetStepId": "CreatePO",
            "sourcePort": "other",
            "targetPort": "input"
        },
        {
            "id": "c20",
            "sourceStepId": "Cooldown",
            "targetStepId": "Deferred",
            "targetPort": "input"
        },
        {
            "id": "c21",
            "sourceStepId": "CreatePO",
            "targetStepId": "Done_3",
            "targetPort": "input"
        }
    ],
    "stickyNotes": [],
    "id": "step-types",
    "name": "Restock review (all 18 step types)"
};

/* ===================================================================== Execution and events */

export const productEvents: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
        "id": "Start",
        "stepType": "ManualTrigger",
        "label": "Start",
        "customProps": {},
        "position": { "x": 100, "y": 60 }
        },
        {
        "id": "GetProducts",
        "stepType": "ApiRequest",
        "label": "Get products",
        "props": {
            "method": "GET",
            "url": "https://dummyjson.com/products?limit=5&select=title,price,stock"
        },
        "customProps": {},
        "position": { "x": 280, "y": 60 }
        },
        {
        "id": "StockValue",
        "stepType": "Custom",
        "label": "Calculate Stock Value",
        "props": {
            "actionType": "inventory.stockValue",
            "input": {
            "products": "{{$.nodes[\"GetProducts\"].response.body.products}}"
            }
        },
        "customStepId": "inventory.stockValue",
        "customProps": {
            "description": "Totals the stock value of a list of products.",
            "iconCss": "e-icons e-chart",
            "__ej2WorkflowCustomStepDefinition": {
            "id": "inventory.stockValue",
            "name": "Calculate Stock Value",
            "fields": [
                {
                "key": "products",
                "label": "Products",
                "type": "TextBox",
                "defaultValue": "{{$.nodes[\"GetProducts\"].response.body.products}}",
                "required": true,
                "disabled": false,
                "placeholder": "Products list",
                "description": "",
                "options": [],
                "validation": {
                    "minLength": null,
                    "maxLength": null,
                    "min": null,
                    "max": null,
                    "regex": ""
                }
                }
            ]
            }
        },
        "position": { "x": 460, "y": 60 }
        },
        {
        "id": "Summary",
        "stepType": "Formatter",
        "label": "Format the result",
        "props": {
            "inputSource": "ContextPath",
            "sourcePath": "{{$.nodes[\"StockValue\"].response}}",
            "format": "Table"
        },
        "customProps": {},
        "position": { "x": 680, "y": 60 },
        "size": { "width": 80, "height": 80 }
        },
        {
        "id": "TellBuyer",
        "stepType": "Notify",
        "label": "Email the buyer",
        "props": {
            "channel": "Email",
            "to": "james.anderson@gmail.com",
            "subject": "Stock value: {{$.nodes[\"StockValue\"].response.total}}",
            "message": "{{$.nodes[\"Summary\"].response}}"
        },
        "customProps": {},
        "position": { "x": 900, "y": 60 }
        },
        {
        "id": "Done",
        "stepType": "End",
        "label": "Done",
        "props": { "endMessage": "Stock value sent." },
        "customProps": {},
        "position": { "x": 1080, "y": 60 }
        }
    ],
    "workflowConnections": [
        {
        "id": "c1",
        "sourceStepId": "Start",
        "targetStepId": "GetProducts",
        "targetPort": "input"
        },
        {
        "id": "c2",
        "sourceStepId": "GetProducts",
        "targetStepId": "StockValue",
        "targetPort": "input"
        },
        {
        "id": "c3",
        "sourceStepId": "StockValue",
        "targetStepId": "Summary",
        "targetPort": "input"
        },
        {
        "id": "c4",
        "sourceStepId": "Summary",
        "targetStepId": "TellBuyer",
        "targetPort": "input"
        },
        {
        "id": "c5",
        "sourceStepId": "TellBuyer",
        "targetStepId": "Done",
        "targetPort": "input"
        }
    ],
    "stickyNotes": [],
    "id": "stock-value",
    "name": "Stock value check"
} as WorkflowDefinition;

/* ===================================================================== Data mapping: expressions step by step */

export const expressionsGuide: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "Start",
            "stepType": "ManualTrigger",
            "label": "Start",
            "customProps": {},
            "position": {
                "x": 100,
                "y": 360
            }
        },
        {
            "id": "GetProducts",
            "stepType": "ApiRequest",
            "label": "Get products",
            "props": {
                "method": "GET",
                "url": "https://dummyjson.com/products?limit=12&select=title,price,rating,stock,category"
            },
            "customProps": {},
            "position": {
                "x": 255.97527668832993,
                "y": 360
            }
        },
        {
            "id": "TopRated",
            "stepType": "Filter",
            "label": "Rated 4.5 or more",
            "props": {
                "itemsPath": "$.nodes[\"GetProducts\"].response.body.products",
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.loop.currentItem.rating}}",
                        "valueType": "Number",
                        "operator": "GreaterThanOrEqual",
                        "value": 4.5
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 405.4391285674209,
                "y": 360.0247233116701
            }
        },
        {
            "id": "Cheapest",
            "stepType": "Sort",
            "label": "Cheapest first",
            "props": {
                "itemsPath": "$.nodes[\"TopRated\"].response",
                "sortBy": "price",
                "sortDirection": "Ascending"
            },
            "customProps": {},
            "position": {
                "x": 557.774187397606,
                "y": 360
            }
        },
        {
            "id": "EachItem",
            "stepType": "Loop",
            "label": "Each product",
            "props": {
                "itemsPath": "$.nodes[\"Cheapest\"].response",
                "maxIterations": 5
            },
            "customProps": {},
            "position": {
                "x": 704.7413233352235,
                "y": 359.6852781174341
            }
        },
        {
            "id": "ItemLine",
            "stepType": "Formatter",
            "label": "Product line",
            "props": {
                "inputSource": "ContextPath",
                "sourcePath": "{{$.loop.currentItem}}",
                "format": "Text"
            },
            "customProps": {},
            "position": {
                "x": 896.6121466520892,
                "y": 269.30589224745034
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "Subtotal",
            "stepType": "SetVariable",
            "label": "Subtotal (3 units)",
            "props": {
                "variables": [
                    {
                        "variableName": "subtotal",
                        "isMathOperation": true,
                        "firstValue": "{{$.nodes[\"Cheapest\"].response[0].price}}",
                        "operator": "Multiply",
                        "secondValue": 3
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 897.1203137609875,
                "y": 454.4501961006171
            }
        },
        {
            "id": "Total",
            "stepType": "SetVariable",
            "label": "Total with 18% tax",
            "props": {
                "variables": [
                    {
                        "variableName": "total",
                        "isMathOperation": true,
                        "firstValue": "{{$.nodes[\"Subtotal\"].response.subtotal}}",
                        "operator": "Percentage",
                        "secondValue": 118
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 1048.4491679964415,
                "y": 454.1467009638968
            }
        },
        {
            "id": "Receipt",
            "stepType": "Formatter",
            "label": "Format the receipt",
            "props": {
                "inputSource": "ContextPath",
                "sourcePath": "{{$.nodes[\"Total\"].response}}",
                "format": "JSON"
            },
            "customProps": {},
            "position": {
                "x": 1221.9573795039223,
                "y": 453.66789704868796
            },
            "size": {
                "width": 80,
                "height": 80
            }
        },
        {
            "id": "Done",
            "stepType": "End",
            "label": "Done",
            "props": {
                "endMessage": "3 x {{$.nodes[\"Cheapest\"].response[0].title}} = {{$.nodes[\"Total\"].response.total}} with tax"
            },
            "customProps": {},
            "position": {
                "x": 1387.4562139101793,
                "y": 453.21831906776885
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c1",
            "sourceStepId": "Start",
            "targetStepId": "GetProducts",
            "targetPort": "input"
        },
        {
            "id": "c2",
            "sourceStepId": "GetProducts",
            "targetStepId": "TopRated",
            "targetPort": "input"
        },
        {
            "id": "c3",
            "sourceStepId": "TopRated",
            "targetStepId": "Cheapest",
            "targetPort": "input"
        },
        {
            "id": "c4",
            "sourceStepId": "Cheapest",
            "targetStepId": "EachItem",
            "targetPort": "input"
        },
        {
            "id": "c5",
            "sourceStepId": "EachItem",
            "targetStepId": "ItemLine",
            "sourcePort": "loop",
            "targetPort": "input"
        },
        {
            "id": "c6",
            "sourceStepId": "EachItem",
            "targetStepId": "Subtotal",
            "sourcePort": "done",
            "targetPort": "input"
        },
        {
            "id": "c7",
            "sourceStepId": "Subtotal",
            "targetStepId": "Total",
            "targetPort": "input"
        },
        {
            "id": "c8",
            "sourceStepId": "Total",
            "targetStepId": "Receipt",
            "targetPort": "input"
        },
        {
            "id": "c9",
            "sourceStepId": "Receipt",
            "targetStepId": "Done",
            "targetPort": "input"
        }
    ],
    "stickyNotes": [
        {
            "id": "NoteFilter",
            "content": "## Filter\n- Reads the list from `$.nodes[\"GetProducts\"].response.body.products`\n- Keeps items where `{{$.loop.currentItem.rating}}` >= 4.5\n\n## Sort\n- `itemsPath` points at the Filter output\n- `sortBy: price`, ascending\n\n## Loop\n- Runs once per sorted item\n- `{{$.loop.currentItem}}` is the current product",
            "position": {
                "x": 891.6,
                "y": 260.29
            },
            "size": {
                "width": 1101.7000000000005,
                "height": 563.8300000000002
            },
            "style": {
                "fill": "#e0f2fe"
            }
        }
    ],
    "id": "expressions",
    "name": "Price a top-rated order"
};

/* ===================================================================== API and AI request handling */

export const requestShaping: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "FormInputTrigger",
            "stepType": "FormInputTrigger",
            "label": "Choose learning topics",
            "props": {
                "fields": [
                    {
                        "name": "Topics",
                        "type": "CheckBoxes",
                        "required": true,
                        "label": "Topics",
                        "options": [
                            {
                                "label": "Artificial intelligence",
                                "value": "Artificial intelligence"
                            },
                            {
                                "label": "Solar energy",
                                "value": "Solar energy"
                            },
                            {
                                "label": "Blockchain",
                                "value": "Blockchain"
                            },
                            {
                                "label": "Photosynthesis",
                                "value": "Photosynthesis"
                            }
                        ]
                    },
                    {
                        "name": "Learner Name",
                        "type": "TextBox",
                        "required": false,
                        "label": "Learner Name",
                        "defaultValue": "Alex"
                    }
                ],
                "formTitle": "Learning Topic Form"
            },
            "customProps": {},
            "position": {
                "x": 100,
                "y": 329.6000061035156
            },
            "size": {},
            "appearance": {
                "iconCss": "",
                "strokeColor": "",
                "strokeWidth": 1,
                "fill": "",
                "textColor": ""
            },
            "errorHandling": {
                "timeoutMs": 0,
                "continueOnError": false,
                "retryPolicy": {
                    "enabled": false,
                    "maxAttempts": 1,
                    "delayMs": 0
                },
                "errorPort": false
            }
        },
        {
            "id": "Loop",
            "stepType": "Loop",
            "label": "Process Topics",
            "props": {
                "maxIterations": 10,
                "itemsPath": "{{$.nodes[\"FormInputTrigger\"].response.Topics}}"
            },
            "customProps": {},
            "position": {
                "x": 280,
                "y": 329.6000061035156
            },
            "size": {},
            "appearance": {
                "iconCss": "",
                "strokeColor": "",
                "strokeWidth": 1,
                "fill": "",
                "textColor": ""
            },
            "errorHandling": {
                "timeoutMs": 0,
                "continueOnError": false,
                "retryPolicy": {
                    "enabled": false,
                    "maxAttempts": 1,
                    "delayMs": 0
                },
                "errorPort": false
            }
        },
        {
            "id": "ApiRequest",
            "stepType": "ApiRequest",
            "label": "Search Wikipedia",
            "props": {
                "method": "GET",
                "url": "https://en.wikipedia.org/w/api.php"
            },
            "customProps": {},
            "position": {
                "x": 472,
                "y": 249.60000610351562
            },
            "size": {},
            "appearance": {
                "iconCss": "",
                "strokeColor": "",
                "strokeWidth": 1,
                "fill": "",
                "textColor": ""
            },
            "errorHandling": {
                "timeoutMs": 0,
                "continueOnError": false,
                "retryPolicy": {
                    "enabled": false,
                    "maxAttempts": 1,
                    "delayMs": 0
                },
                "errorPort": false
            }
        },
        {
            "id": "End",
            "stepType": "End",
            "label": "End",
            "customProps": {},
            "position": {
                "x": 473,
                "y": 422.6000061035156
            },
            "size": {},
            "appearance": {
                "iconCss": "",
                "strokeColor": "",
                "strokeWidth": 1,
                "fill": "",
                "textColor": ""
            },
            "errorHandling": {
                "timeoutMs": 0,
                "continueOnError": false,
                "retryPolicy": {
                    "enabled": false,
                    "maxAttempts": 1,
                    "delayMs": 0
                },
                "errorPort": false
            }
        },
        {
            "id": "AI",
            "stepType": "AI",
            "label": "Write Learning Notes",
            "props": {
                "serverUrl": "https://ai-samples-server-f5hta2h9g5aqhcfg.southindia-01.azurewebsites.net/api/workflow-designer",
                "outputFormat": "Text",
                "provider": "Gemini",
                "model": "gemini-3.1-flash-lite",
                "prompt": "You are a learning assistant.\n\nCreate beginner-friendly learning notes using only the provided\nWikipedia search information.\n\nLearner: {{$.nodes[\"FormInputTrigger\"].response[\"Learner Name\"]}}\nRequested topic: {{$.loop.currentItem}}\nWikipedia title: {{$.nodes[\"ApiRequest\"].response.body.query.search[0].title}}\nWikipedia information: {{$.nodes[\"ApiRequest\"].response.body.query.search[0].snippet}}\n\nReturn only valid JSON in the following structure:\n\n{\n  \"topic\": \"Topic name\",\n  \"simpleExplanation\": \"A short beginner-friendly explanation\",\n  \"keyPoints\": [\n    \"Key point 1\",\n    \"Key point 2\",\n    \"Key point 3\"\n  ],\n  \"practicalExample\": \"One simple real-world example\",\n  \"difficulty\": \"Beginner\"\n}\n\nDo not include markdown or information unrelated to the supplied content.",
                "systemPrompt": "You are a beginner-friendly educational assistant.\n \nYour task is to convert the provided Wikipedia search information into short, clear, and accurate learning notes.\n \nInstructions:\n1. Use only the information provided in the user prompt.\n2. Do not invent facts or add unrelated information.\n3. Remove HTML tags from the Wikipedia snippet.\n4. Use simple language that a beginner can understand.\n5. Provide exactly three key points.\n6. Provide one simple practical example when supported by the given information.\n7. Set difficulty as Beginner, Intermediate, or Advanced.\n8. Return only valid JSON.\n9. Do not include markdown, code fences, headings, or additional explanation.\n10. If the provided Wikipedia information is empty or insufficient, return an error using the required JSON structure."
            },
            "customProps": {},
            "position": {
                "x": 617,
                "y": 329.6000061035156
            },
            "size": {},
            "appearance": {
                "iconCss": "",
                "strokeColor": "",
                "strokeWidth": 1,
                "fill": "",
                "textColor": ""
            },
            "errorHandling": {
                "timeoutMs": 0,
                "continueOnError": false,
                "retryPolicy": {
                    "enabled": false,
                    "maxAttempts": 1,
                    "delayMs": 0
                },
                "errorPort": false
            }
        },
        {
            "id": "Formatter",
            "stepType": "Formatter",
            "label": "Formatter",
            "props": {
                "inputSource": "PreviousStep",
                "format": "Markdown"
            },
            "customProps": {},
            "position": {
                "x": 777,
                "y": 329.6000061035156
            },
            "size": {
                "width": 80,
                "height": 80
            },
            "appearance": {
                "iconCss": "",
                "strokeColor": "",
                "strokeWidth": 1,
                "fill": "",
                "textColor": ""
            },
            "errorHandling": {
                "timeoutMs": 0,
                "continueOnError": false,
                "retryPolicy": {
                    "enabled": false,
                    "maxAttempts": 1,
                    "delayMs": 0
                },
                "errorPort": false
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c",
            "sourceStepId": "FormInputTrigger",
            "targetStepId": "Loop",
            "sourcePort": "output",
            "targetPort": "input",
            "label": "",
            "type": "Orthogonal",
            "sourceDecorator": "None",
            "targetDecorator": "Arrow",
            "style": {
                "strokeColor": "",
                "strokeWidth": 1,
                "strokeDashArray": ""
            }
        },
        {
            "id": "c_2",
            "sourceStepId": "Loop",
            "targetStepId": "End",
            "sourcePort": "done",
            "targetPort": "input",
            "label": "",
            "type": "Orthogonal",
            "sourceDecorator": "None",
            "targetDecorator": "Arrow",
            "style": {
                "strokeColor": "",
                "strokeWidth": 1,
                "strokeDashArray": ""
            }
        },
        {
            "id": "c_3",
            "sourceStepId": "ApiRequest",
            "targetStepId": "AI",
            "sourcePort": "output",
            "targetPort": "input",
            "label": "",
            "type": "Orthogonal",
            "sourceDecorator": "None",
            "targetDecorator": "Arrow",
            "style": {
                "strokeColor": "",
                "strokeWidth": 1,
                "strokeDashArray": ""
            }
        },
        {
            "id": "c_4",
            "sourceStepId": "AI",
            "targetStepId": "Formatter",
            "sourcePort": "output",
            "targetPort": "input",
            "label": "",
            "type": "Orthogonal",
            "sourceDecorator": "None",
            "targetDecorator": "Arrow",
            "style": {
                "strokeColor": "",
                "strokeWidth": 1,
                "strokeDashArray": ""
            }
        },
        {
            "id": "connectorBuUWm",
            "sourceStepId": "Loop",
            "targetStepId": "ApiRequest",
            "sourcePort": "loop",
            "targetPort": "input",
            "label": "",
            "type": "Orthogonal",
            "sourceDecorator": "None",
            "targetDecorator": "Arrow",
            "style": {
                "strokeColor": "",
                "strokeWidth": 1,
                "strokeDashArray": ""
            }
        }
    ],
    "stickyNotes": [],
    "id": "workflow_219",
    "name": "Wikipedia AI Learning Notes Generator"
};

/* ===================================================================== Condition routing (feedback) */

export const conditionRouting: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'feedback-routing', name: 'Feedback routing',
    workflowSteps: [
        { id: 'Feedback', stepType: 'FormInputTrigger', label: 'Customer feedback', position: { x: 100, y: 320 },
            props: { formTitle: 'Customer Feedback Survey', fields: [
                { name: 'email', label: 'Your email', type: 'Email', required: true, defaultValue: 'sophia.martin@gmail.com' },
                { name: 'rating', label: 'Rating (1 to 5)', type: 'Number', required: true, defaultValue: 2 },
                { name: 'comment', label: 'Comment', type: 'TextArea', required: false, defaultValue: 'The delivery was late.' }] } },
        { id: 'Store', stepType: 'ApiRequest', label: 'Store the feedback', position: { x: 330, y: 320 },
            props: { method: 'POST', url: JSONPLACEHOLDER + '/posts', bodyType: 'Json', headers: [], queryParams: [], authRef: '',
                body: '{ "title": "Rating {{$.nodes[\'Feedback\'].response.rating}}", "body": "{{$.nodes[\'Feedback\'].response.comment}}", "userId": 1 }' } },
        { id: 'IsUnhappy', stepType: 'Condition', label: 'Unhappy customer?', position: { x: 560, y: 320 },
            props: { conditionLogic: 'OR', conditions: [
                { field: '{{$.nodes["Feedback"].response.rating}}', valueType: 'Number', operator: 'LessThanOrEqual', value: 2 },
                { field: '{{$.nodes["Feedback"].response.comment}}', valueType: 'String', operator: 'Contains', value: 'refund' }] } },
        { id: 'AlertSupport', stepType: 'Notify', label: 'Alert the support team', position: { x: 790, y: 180 },
            props: { channel: 'Email', to: 'daniel.thomas@gmail.com', cc: '', subject: 'Unhappy customer (rating {{$.nodes["Feedback"].response.rating}})',
                message: '{{$.nodes["Feedback"].response.email}} wrote: {{$.nodes["Feedback"].response.comment}}. Feedback #{{$.nodes["Store"].response.body.id}}.' } },
        { id: 'Escalated', stepType: 'End', label: 'Escalated', position: { x: 1020, y: 180 }, props: { endMessage: 'Sent to support.' } },
        { id: 'ThankYou', stepType: 'Notify', label: 'Thank the customer', position: { x: 790, y: 460 },
            props: { channel: 'Email', to: '{{$.nodes["Feedback"].response.email}}', cc: '', subject: 'Thanks for your feedback', message: 'Thanks for rating us {{$.nodes["Feedback"].response.rating}} out of 5.' } },
        { id: 'Thanked', stepType: 'End', label: 'Thanked', position: { x: 1020, y: 460 }, props: { endMessage: 'Customer thanked.' } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Feedback', targetStepId: 'Store' },
        { id: 'c2', sourceStepId: 'Store', targetStepId: 'IsUnhappy' },
        { id: 'c3', sourceStepId: 'IsUnhappy', sourcePort: 'true', targetStepId: 'AlertSupport' },
        { id: 'c4', sourceStepId: 'IsUnhappy', sourcePort: 'false', targetStepId: 'ThankYou' },
        { id: 'c5', sourceStepId: 'AlertSupport', targetStepId: 'Escalated' },
        { id: 'c6', sourceStepId: 'ThankYou', targetStepId: 'Thanked' }
    ]
} as WorkflowDefinition;

/* ===================================================================== Manual trigger */

export const manualQuote: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'manual-quote', name: 'Quote of the day',
    workflowSteps: [
        { id: 'RunNow', stepType: 'ManualTrigger', label: 'Run now', position: { x: 140, y: 300 } },
        { id: 'GetQuote', stepType: 'ApiRequest', label: 'Get a Random Quote', position: { x: 370, y: 300 },
            props: { method: 'GET', url: DUMMYJSON + '/quotes/random', headers: [], queryParams: [], authRef: '' } },
        { id: 'Format', stepType: 'Formatter', label: 'Format the Quote', position: { x: 600, y: 300 },
            props: { inputSource: 'ContextPath', sourcePath: '{{$.nodes["GetQuote"].response.body}}', format: 'Table' } },
        { id: 'Done', stepType: 'End', label: 'Quote Ready', position: { x: 830, y: 300 },
            props: { endMessage: '“{{$.nodes["GetQuote"].response.body.quote}}” — {{$.nodes["GetQuote"].response.body.author}}' } }
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'RunNow', targetStepId: 'GetQuote' },
        { id: 'c2', sourceStepId: 'GetQuote', targetStepId: 'Format' },
        { id: 'c3', sourceStepId: 'Format', targetStepId: 'Done' }
    ]
} as WorkflowDefinition;

/* ===================================================================== API and branching (Condition + Switch) */

export const apiBranching: WorkflowDefinition = {
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "Feedback",
            "stepType": "FormInputTrigger",
            "label": "Customer feedback",
            "props": {
                "formTitle": "Customer Feedback Survey",
                "fields": [
                    {
                        "name": "email",
                        "label": "Your email",
                        "type": "Email",
                        "required": true,
                        "defaultValue": "emma.johnson@gmail.com"
                    },
                    {
                        "name": "rating",
                        "label": "Rating (1 to 5)",
                        "type": "Number",
                        "required": true,
                        "defaultValue": 2
                    },
                    {
                        "name": "topic",
                        "label": "Topic",
                        "type": "DropDown",
                        "required": true,
                        "defaultValue": "Delivery",
                        "options": [
                            {
                                "label": "Delivery",
                                "value": "Delivery"
                            },
                            {
                                "label": "Billing",
                                "value": "Billing"
                            },
                            {
                                "label": "Product",
                                "value": "Product"
                            }
                        ]
                    },
                    {
                        "name": "comment",
                        "label": "Comment",
                        "type": "TextArea",
                        "required": false,
                        "defaultValue": "The parcel arrived three days late."
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 170.228651476637,
                "y": 294.513916015625
            }
        },
        {
            "id": "Store",
            "stepType": "ApiRequest",
            "label": "Store the feedback",
            "props": {
                "method": "POST",
                "url": "https://jsonplaceholder.typicode.com/posts",
                "bodyType": "Json",
                "headers": [
                    {
                        "key": "Accept",
                        "value": "application/json"
                    }
                ],
                "body": "{ \"title\": \"{{$.nodes['Feedback'].response.topic}}: rating {{$.nodes['Feedback'].response.rating}}\", \"body\": \"{{$.nodes['Feedback'].response.comment}}\", \"userId\": 1 }"
            },
            "customProps": {},
            "position": {
                "x": 348.7993344879505,
                "y": 294.3236883451872
            },
            "errorHandling": {
                "retryPolicy": {
                    "enabled": true,
                    "maxAttempts": 2,
                    "delayMs": 1000
                }
            }
        },
        {
            "id": "IsUnhappy",
            "stepType": "Condition",
            "label": "Unhappy customer?",
            "props": {
                "conditionLogic": "OR",
                "conditions": [
                    {
                        "field": "{{$.nodes[\"Feedback\"].response.rating}}",
                        "valueType": "Number",
                        "operator": "LessThanOrEqual",
                        "value": 2
                    },
                    {
                        "field": "{{$.nodes[\"Feedback\"].response.comment}}",
                        "valueType": "String",
                        "operator": "Contains",
                        "value": "refund"
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 510,
                "y": 294.513916015625
            }
        },
        {
            "id": "ByTopic",
            "stepType": "Switch",
            "label": "Which team?",
            "props": {
                "defaultBranch": "other",
                "branches": [
                    {
                        "branchName": "delivery",
                        "condition": {
                            "field": "{{$.nodes[\"Feedback\"].response.topic}}",
                            "valueType": "String",
                            "operator": "Equal",
                            "value": "Delivery"
                        }
                    },
                    {
                        "branchName": "billing",
                        "condition": {
                            "field": "{{$.nodes[\"Feedback\"].response.topic}}",
                            "valueType": "String",
                            "operator": "Equal",
                            "value": "Billing"
                        }
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 720,
                "y": 219.513916015625
            },
            "size": {
                "width": 80,
                "height": 110
            }
        },
        {
            "id": "AlertLogistics",
            "stepType": "Notify",
            "label": "Alert logistics",
            "props": {
                "channel": "Email",
                "to": "robert.clark@gmail.com",
                "subject": "Late delivery complaint (#{{$.nodes[\"Store\"].response.body.id}})",
                "message": "{{$.nodes[\"Feedback\"].response.email}}: {{$.nodes[\"Feedback\"].response.comment}}"
            },
            "customProps": {},
            "position": {
                "x": 930,
                "y": 64.513916015625
            }
        },
        {
            "id": "AlertBilling",
            "stepType": "Notify",
            "label": "Alert billing",
            "props": {
                "channel": "Email",
                "to": "ava.lewis@gmail.com",
                "subject": "Billing complaint (#{{$.nodes[\"Store\"].response.body.id}})",
                "message": "{{$.nodes[\"Feedback\"].response.email}}: {{$.nodes[\"Feedback\"].response.comment}}"
            },
            "customProps": {},
            "position": {
                "x": 930,
                "y": 219.513916015625
            }
        },
        {
            "id": "AlertSupport",
            "stepType": "Notify",
            "label": "Alert support",
            "props": {
                "channel": "Email",
                "to": "william.walker@gmail.com",
                "subject": "Product complaint (#{{$.nodes[\"Store\"].response.body.id}})",
                "message": "{{$.nodes[\"Feedback\"].response.email}}: {{$.nodes[\"Feedback\"].response.comment}}"
            },
            "customProps": {},
            "position": {
                "x": 930,
                "y": 354.513916015625
            }
        },
        {
            "id": "Escalated",
            "stepType": "End",
            "label": "Escalated",
            "props": {
                "endMessage": "Sent to the {{$.nodes[\"Feedback\"].response.topic}} team."
            },
            "customProps": {},
            "position": {
                "x": 1140,
                "y": 64.513916015625
            }
        },
        {
            "id": "ThankYou",
            "stepType": "Notify",
            "label": "Thank the customer",
            "props": {
                "channel": "Email",
                "to": "{{$.nodes[\"Feedback\"].response.email}}",
                "subject": "Thanks for your feedback",
                "message": "Thanks for rating us {{$.nodes[\"Feedback\"].response.rating}} out of 5."
            },
            "customProps": {},
            "position": {
                "x": 720,
                "y": 429.513916015625
            }
        },
        {
            "id": "Thanked",
            "stepType": "End",
            "label": "Thanked",
            "props": {
                "endMessage": "Customer thanked."
            },
            "customProps": {},
            "position": {
                "x": 1140,
                "y": 484.513916015625
            }
        },
        {
            "id": "Escalated_2",
            "stepType": "End",
            "label": "Escalated",
            "props": {
                "endMessage": "Sent to the {{$.nodes[\"Feedback\"].response.topic}} team."
            },
            "customProps": {},
            "position": {
                "x": 1140,
                "y": 219.513916015625
            }
        },
        {
            "id": "Escalated_3",
            "stepType": "End",
            "label": "Escalated",
            "props": {
                "endMessage": "Sent to the {{$.nodes[\"Feedback\"].response.topic}} team."
            },
            "customProps": {},
            "position": {
                "x": 1140,
                "y": 354.513916015625
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c1",
            "sourceStepId": "Feedback",
            "targetStepId": "Store",
            "targetPort": "input"
        },
        {
            "id": "c2",
            "sourceStepId": "Store",
            "targetStepId": "IsUnhappy",
            "targetPort": "input"
        },
        {
            "id": "c3",
            "sourceStepId": "IsUnhappy",
            "targetStepId": "ByTopic",
            "sourcePort": "true",
            "targetPort": "input"
        },
        {
            "id": "c4",
            "sourceStepId": "IsUnhappy",
            "targetStepId": "ThankYou",
            "sourcePort": "false",
            "targetPort": "input"
        },
        {
            "id": "c5",
            "sourceStepId": "ByTopic",
            "targetStepId": "AlertLogistics",
            "sourcePort": "delivery",
            "targetPort": "input"
        },
        {
            "id": "c6",
            "sourceStepId": "ByTopic",
            "targetStepId": "AlertBilling",
            "sourcePort": "billing",
            "targetPort": "input"
        },
        {
            "id": "c7",
            "sourceStepId": "ByTopic",
            "targetStepId": "AlertSupport",
            "sourcePort": "other",
            "targetPort": "input"
        },
        {
            "id": "c8",
            "sourceStepId": "AlertLogistics",
            "targetStepId": "Escalated",
            "targetPort": "input"
        },
        {
            "id": "c9",
            "sourceStepId": "AlertBilling",
            "targetStepId": "Escalated_2",
            "targetPort": "input"
        },
        {
            "id": "c10",
            "sourceStepId": "AlertSupport",
            "targetStepId": "Escalated_3",
            "targetPort": "input"
        },
        {
            "id": "c11",
            "sourceStepId": "ThankYou",
            "targetStepId": "Thanked",
            "targetPort": "input"
        }
    ],
    "stickyNotes": [],
    "id": "complaint-routing",
    "name": "Complaint routing"
};

/* ===================================================================== One workflow per remaining sample */

const form = (id: string, name: string, x: number, y: number, title: string, fields: WorkflowInputFieldModel[]): WorkflowStep =>
    ({ id: id, stepType: 'FormInputTrigger', label: name, position: { x: x, y: y }, props: { formTitle: title, fields: fields } });
const notify = (id: string, name: string, x: number, y: number, to: string, subject: string, message: string): WorkflowStep =>
    ({ id: id, stepType: 'Notify', label: name, position: { x: x, y: y }, props: { channel: 'Email', to: to, cc: '', subject: subject, message: message } });
const end = (id: string, name: string, x: number, y: number, message: string): WorkflowStep =>
    ({ id: id, stepType: 'End', label: name, position: { x: x, y: y }, props: { endMessage: message } });

/** Read-only mode: a leave request with a manager approval. */
export const leaveRequest: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'leave-request', name: 'Leave request approval',
    workflowSteps: [
        form('Request', 'Leave request', 100, 280, 'Leave Request', [
            { name: 'employee', label: 'Employee email', type: 'Email', required: true, defaultValue: 'mia.hall@gmail.com' },
            { name: 'days', label: 'Days off', type: 'Number', required: true, defaultValue: 3 }]),
        { id: 'Manager', stepType: 'Approve', label: 'Manager approval', position: { x: 330, y: 280 },
            props: { reviewers: [{ type: 'Role', value: 'Line manager' }], requestMessage: 'Approve {{$.nodes["Request"].response.days}} days off?',
                requestFields: [{ label: 'Employee', value: '{{$.nodes["Request"].response.employee}}' }] } },
        notify('Approved', 'Confirm the leave', 560, 160, '{{$.nodes["Request"].response.employee}}', 'Leave approved', 'Your {{$.nodes["Request"].response.days}} days off are approved.'),
        notify('Declined', 'Explain the decline', 560, 400, '{{$.nodes["Request"].response.employee}}', 'Leave declined', 'Please talk to your manager about other dates.'),
        end('Booked', 'Booked', 790, 160, 'Leave booked.'),
        end('NotBooked', 'Not booked', 790, 400, 'Leave not booked.')
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Request', targetStepId: 'Manager' },
        { id: 'c2', sourceStepId: 'Manager', sourcePort: 'approved', targetStepId: 'Approved' },
        { id: 'c3', sourceStepId: 'Manager', sourcePort: 'declined', targetStepId: 'Declined' },
        { id: 'c4', sourceStepId: 'Approved', targetStepId: 'Booked' },
        { id: 'c5', sourceStepId: 'Declined', targetStepId: 'NotBooked' }
    ]
} as WorkflowDefinition;

/** Toolbar and panels: support ticket triage by priority. */
export const ticketTriage: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'ticket-triage', name: 'Support ticket triage',
    workflowSteps: [
        form('Ticket', 'New ticket', 100, 300, 'Support Ticket', [
            { name: 'subject', label: 'Subject', type: 'TextBox', required: true, defaultValue: 'Cannot sign in' },
            { name: 'priority', label: 'Priority', type: 'DropDown', required: true, defaultValue: 'High',
                options: [{ label: 'Low', value: 'Low' }, { label: 'High', value: 'High' }] }]),
        { id: 'IsHigh', stepType: 'Condition', label: 'High priority?', position: { x: 330, y: 300 },
            props: { conditionLogic: 'AND', conditions: [{ field: '{{$.nodes["Ticket"].response.priority}}', valueType: 'String', operator: 'Equal', value: 'High' }] } },
        notify('OnCall', 'Page the on-call engineer', 560, 180, 'henry.young@gmail.com', 'High priority: {{$.nodes["Ticket"].response.subject}}', 'Please respond within 30 minutes.'),
        notify('Queue', 'Add to the queue', 560, 420, 'grace.allen@gmail.com', 'New ticket: {{$.nodes["Ticket"].response.subject}}', 'Queued for the next working day.'),
        end('Paged', 'Paged', 790, 180, 'Engineer paged.'),
        end('Queued', 'Queued', 790, 420, 'Ticket queued.')
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Ticket', targetStepId: 'IsHigh' },
        { id: 'c2', sourceStepId: 'IsHigh', sourcePort: 'true', targetStepId: 'OnCall' },
        { id: 'c3', sourceStepId: 'IsHigh', sourcePort: 'false', targetStepId: 'Queue' },
        { id: 'c4', sourceStepId: 'OnCall', targetStepId: 'Paged' },
        { id: 'c5', sourceStepId: 'Queue', targetStepId: 'Queued' }
    ]
} as WorkflowDefinition;

/** Step template: order fulfilment (uses form, API, condition, notify and end steps). */
export const orderFulfilment: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'order-fulfilment', name: 'Order fulfilment',
    workflowSteps: [
        form('Order', 'New order', 0, 0, 'Place an Order', [
            { name: 'email', label: 'Email', type: 'Email', required: true, defaultValue: 'lucas.king@gmail.com' },
            { name: 'productId', label: 'Product id', type: 'Number', required: true, defaultValue: 1 }]),
        { id: 'CheckStock', stepType: 'ApiRequest', label: 'Check the stock', position: { x: 0, y: 0 },
            props: { method: 'GET', url: DUMMYJSON + '/products/{{$.nodes["Order"].response.productId}}?select=title,stock', headers: [], queryParams: [], authRef: '' } },
        { id: 'InStock', stepType: 'Condition', label: 'In stock?', position: { x: 0, y: 0 },
            props: { conditionLogic: 'AND', conditions: [{ field: '{{$.nodes["CheckStock"].response.body.stock}}', valueType: 'Number', operator: 'GreaterThan', value: 0 }] } },
        notify('Ship', 'Confirm the shipment', 0, 0, '{{$.nodes["Order"].response.email}}', 'Your order is on its way', '{{$.nodes["CheckStock"].response.body.title}} ships today.'),
        end('Shipped', 'Shipped', 0, 0, 'Order shipped.'),
        notify('Backorder', 'Offer a backorder', 0, 0, '{{$.nodes["Order"].response.email}}', 'Temporarily out of stock', 'We will ship as soon as it is back.'),
        end('Backordered', 'Backordered', 0, 0, 'Order backordered.')
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Order', targetStepId: 'CheckStock' },
        { id: 'c2', sourceStepId: 'CheckStock', targetStepId: 'InStock' },
        { id: 'c3', sourceStepId: 'InStock', sourcePort: 'true', targetStepId: 'Ship' },
        { id: 'c4', sourceStepId: 'InStock', sourcePort: 'false', targetStepId: 'Backorder' },
        { id: 'c5', sourceStepId: 'Ship', targetStepId: 'Shipped' },
        { id: 'c6', sourceStepId: 'Backorder', targetStepId: 'Backordered' }
    ]
} as WorkflowDefinition;

/** Save and load: newsletter sign-up. */
export const newsletterSignup: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'newsletter-signup', name: 'Newsletter sign-up',
    workflowSteps: [
        form('Signup', 'Sign-up form', 100, 260, 'Newsletter Sign-up', [
            { name: 'email', label: 'Email', type: 'Email', required: true, defaultValue: 'chloe.wright@gmail.com' },
            { name: 'topic', label: 'Topic', type: 'DropDown', required: true, defaultValue: 'Product news',
                options: [{ label: 'Product news', value: 'Product news' }, { label: 'Tips', value: 'Tips' }] }]),
        { id: 'Subscribe', stepType: 'ApiRequest', label: 'Add the subscriber', position: { x: 330, y: 260 },
            props: { method: 'POST', url: JSONPLACEHOLDER + '/users', bodyType: 'Json', headers: [], queryParams: [], authRef: '',
                body: '{ "email": "{{$.nodes[\'Signup\'].response.email}}", "topic": "{{$.nodes[\'Signup\'].response.topic}}" }' } },
        notify('Welcome', 'Send the welcome email', 560, 260, '{{$.nodes["Signup"].response.email}}', 'Welcome aboard', 'You will receive {{$.nodes["Signup"].response.topic}} every week.'),
        end('Subscribed', 'Subscribed', 790, 260, 'Subscriber #{{$.nodes["Subscribe"].response.body.id}} added.')
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Signup', targetStepId: 'Subscribe' },
        { id: 'c2', sourceStepId: 'Subscribe', targetStepId: 'Welcome' },
        { id: 'c3', sourceStepId: 'Welcome', targetStepId: 'Subscribed' }
    ]
} as WorkflowDefinition;

/** Localization: customer welcome with a plan switch. */
export const planWelcome: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'plan-welcome', name: 'Plan welcome',
    workflowSteps: [
        form('Join', 'New member', 100, 280, 'Join Us', [
            { name: 'email', label: 'Email', type: 'Email', required: true, defaultValue: 'ethan.scott@gmail.com' },
            { name: 'plan', label: 'Plan', type: 'RadioButton', required: true, defaultValue: 'pro',
                options: [{ label: 'Free', value: 'free' }, { label: 'Pro', value: 'pro' }] }]),
        { id: 'ByPlan', stepType: 'Switch', label: 'Which plan?', position: { x: 330, y: 280 },
            props: { defaultBranch: 'free', branches: [
                { branchName: 'pro', condition: { field: '{{$.nodes["Join"].response.plan}}', valueType: 'String', operator: 'Equal', value: 'pro' } }] } },
        notify('ProMail', 'Send the Pro guide', 560, 160, '{{$.nodes["Join"].response.email}}', 'Welcome to Pro', 'Here is your Pro getting-started guide.'),
        notify('FreeMail', 'Send the Free tips', 560, 400, '{{$.nodes["Join"].response.email}}', 'Welcome', 'Here are some tips to get started.'),
        end('Done', 'Done', 790, 280, 'Welcome message sent.')
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Join', targetStepId: 'ByPlan' },
        { id: 'c2', sourceStepId: 'ByPlan', sourcePort: 'pro', targetStepId: 'ProMail' },
        { id: 'c3', sourceStepId: 'ByPlan', sourcePort: 'free', targetStepId: 'FreeMail' },
        { id: 'c4', sourceStepId: 'ProMail', targetStepId: 'Done' },
        { id: 'c5', sourceStepId: 'FreeMail', targetStepId: 'Done' }
    ]
} as WorkflowDefinition;

/** Keyboard accessibility: expense report with a limit check. */
export const expenseReport: WorkflowDefinition = {
    schemaVersion: '1.0', id: 'expense-report', name: 'Expense report',
    workflowSteps: [
        form('Expense', 'Expense claim', 100, 280, 'Expense Claim', [
            { name: 'employee', label: 'Employee email', type: 'Email', required: true, defaultValue: 'lily.green@gmail.com' },
            { name: 'amount', label: 'Amount', type: 'Number', required: true, defaultValue: 250 }]),
        { id: 'OverLimit', stepType: 'Condition', label: 'Over $200?', position: { x: 330, y: 280 },
            props: { conditionLogic: 'AND', conditions: [{ field: '{{$.nodes["Expense"].response.amount}}', valueType: 'Number', operator: 'GreaterThan', value: 200 }] } },
        notify('Finance', 'Ask finance to review', 560, 160, 'jack.baker@gmail.com', 'Expense over limit', '{{$.nodes["Expense"].response.employee}} claimed {{$.nodes["Expense"].response.amount}}.'),
        notify('AutoPay', 'Confirm the payment', 560, 400, '{{$.nodes["Expense"].response.employee}}', 'Expense paid', 'Your claim of {{$.nodes["Expense"].response.amount}} is paid.'),
        end('Review', 'In review', 790, 160, 'Sent to finance.'),
        end('Paid', 'Paid', 790, 400, 'Expense paid.')
    ],
    workflowConnections: [
        { id: 'c1', sourceStepId: 'Expense', targetStepId: 'OverLimit' },
        { id: 'c2', sourceStepId: 'OverLimit', sourcePort: 'true', targetStepId: 'Finance' },
        { id: 'c3', sourceStepId: 'OverLimit', sourcePort: 'false', targetStepId: 'AutoPay' },
        { id: 'c4', sourceStepId: 'Finance', targetStepId: 'Review' },
        { id: 'c5', sourceStepId: 'AutoPay', targetStepId: 'Paid' }
    ]
} as WorkflowDefinition;



/**
 * Custom step definitions for the step collection. Each field is one input of the step; the field defaults
 * match the `input` object stored in the workflow JSON of the samples.
 */
export const CUSTOM_STEPS: WorkflowCustomStepDefinitionModel[] = [
    {
        id: 'accounts.create',
        label: 'Create Account',
        description: 'Creates a customer account and returns its id.',
        fields: [
            { key: 'company', label: 'Company', type: 'TextBox', required: true, placeholder: 'Company name', defaultValue: '{{$.nodes["NewCustomer"].response.company}}' },
            { key: 'plan', label: 'Plan', type: 'TextBox', required: true, placeholder: 'Plan name', defaultValue: '{{$.nodes["NewCustomer"].response.plan}}' }
        ]
    },
    {
        id: 'workspaces.create',
        label: 'Create Workspace',
        description: 'Sets up a workspace for an account and returns its URL.',
        fields: [
            { key: 'accountId', label: 'Account Id', type: 'TextBox', required: true, placeholder: 'Account id', defaultValue: '{{$.nodes["CreateAccount"].response.accountId}}' }
        ]
    },
    {
        id: 'purchasing.createOrder',
        label: 'Create Purchase Order',
        description: 'Raises a purchase order for a product.',
        fields: [
            { key: 'sku', label: 'Product', type: 'TextBox', required: true, placeholder: 'Product name', defaultValue: '{{$.nodes["ByRating"].response[0].title}}' },
            { key: 'quantity', label: 'Quantity', type: 'NumericTextBox', required: true, defaultValue: 20 },
            { key: 'budget', label: 'Budget', type: 'TextBox', required: true, placeholder: 'Budget', defaultValue: '{{$.nodes["Budget"].response.budget}}' }
        ]
    },
    {
        id: 'inventory.stockValue',
        label: 'Calculate Stock Value',
        description: 'Totals the stock value of a list of products.',
        fields: [
            { key: 'products', label: 'Products', type: 'TextBox', required: true, placeholder: 'Products list', defaultValue: '{{$.nodes["GetProducts"].response.body.products}}' }
        ]
    }
] as WorkflowCustomStepDefinitionModel[];
export const CUSTOM_STEP_COLLECTION: WorkflowStepPaletteSettingsModel = { visible: true, customSteps: CUSTOM_STEPS } as WorkflowStepPaletteSettingsModel;




/**
 * Workflow definitions shared by the Workflow Designer samples.
 */

/**
 * Lays the steps out in columns with a constant 100 px horizontal gap and a constant vertical gap between neighbouring
 * steps. A Formatter grows when it runs, so the gap beside a Formatter is a little wider. The branches of a Condition,
 * Switch, Loop or Approve step are fanned out above and below the step, and each branch ends in its own End step.
 */
const STEP_GAP: number = 100;
const FORMATTER_GAP: number = 140;
const VERTICAL_GAP: number = 90;

/** A step whose id and position are always set, as every step in the sample workflows is. */
type PlacedStep = WorkflowStep & { id: string; position: { x: number; y: number } };
/** A connection whose end points are always set. */
type Link = WorkflowConnection & { sourceStepId: string; targetStepId: string };

/** Gives every extra incoming connection of an End step its own copy of that step, so branches never merge. */
function splitMergedEnds(workflow: WorkflowDefinition): void {
    const links = (workflow.workflowConnections || []) as Link[];
    (workflow.workflowSteps as PlacedStep[]).slice().forEach((step: PlacedStep) => {
        if (step.stepType !== 'End') { return; }
        links.filter((connection: Link) => connection.targetStepId === step.id).slice(1).forEach((connection: Link, index: number) => {
            const duplicatedStep: PlacedStep = JSON.parse(JSON.stringify(step));
            duplicatedStep.id = step.id + '_' + (index + 2);
            workflow.workflowSteps.push(duplicatedStep);
            connection.targetStepId = duplicatedStep.id;
        });
    });
}

export function spaceSteps(workflow: WorkflowDefinition, defaultWidth: number = 80, defaultHeight: number = 80): WorkflowDefinition {
    splitMergedEnds(workflow);
    const steps = workflow.workflowSteps as PlacedStep[];
    const links = (workflow.workflowConnections || []) as Link[];
    const byId: { [id: string]: PlacedStep } = {};
    steps.forEach((step: PlacedStep) => { byId[step.id] = step; });
    const rank: { [id: string]: number } = {};
    steps.forEach((step: PlacedStep) => { rank[step.id] = 0; });
    for (let pass = 0; pass < steps.length; pass++) {
        links.forEach((connection: Link) => {
            if (rank[connection.targetStepId] < rank[connection.sourceStepId] + 1 && rank[connection.sourceStepId] + 1 < steps.length) { rank[connection.targetStepId] = rank[connection.sourceStepId] + 1; }
        });
    }
    const linked: { [id: string]: boolean } = {};
    links.forEach((connection: Link) => { linked[connection.sourceStepId] = true; linked[connection.targetStepId] = true; });
    const maxRank: number = Math.max.apply(null, steps.filter((step: PlacedStep) => linked[step.id]).map((step: PlacedStep) => rank[step.id]).concat([0]));
    steps.forEach((step: PlacedStep) => { if (!linked[step.id] && steps.length > 1) { rank[step.id] = Math.floor(maxRank / 2); } });
    const columns: PlacedStep[][] = [];
    steps.forEach((step: PlacedStep) => { (columns[rank[step.id]] = columns[rank[step.id]] || []).push(step); });
    const widthOf = (step: PlacedStep): number => (step.size && step.size.width) || defaultWidth;
    const heightOf = (step: PlacedStep): number => (step.size && step.size.height) || defaultHeight;
    const centreY: { [id: string]: number } = {};
    const startX: number = 100;
    let previous: PlacedStep[] | undefined;
    let x: number = startX + widthOf(columns.filter(Boolean)[0][0]) / 2;
    columns.forEach((column: PlacedStep[]) => {
        if (!column) { return; }
        const width: number = Math.max.apply(null, column.map(widthOf));
        if (previous) {
            const previousWidth: number = Math.max.apply(null, previous.map(widthOf));
            const hasFormatter = (columnSteps: PlacedStep[]) => columnSteps.some((step: PlacedStep) => step.stepType === 'Formatter');
            x += previousWidth / 2 + (hasFormatter(previous) || hasFormatter(column) ? FORMATTER_GAP : STEP_GAP) + width / 2;
        }
        // Wanted row: fan branches out around the step they leave, otherwise follow the authored row.
        const wanted: { [id: string]: number } = {};
        column.forEach((step: PlacedStep) => {
            const incoming: Link[] = links.filter((connection: Link) => connection.targetStepId === step.id && centreY[connection.sourceStepId] !== undefined);
            if (!incoming.length) { wanted[step.id] = step.position.y + heightOf(step) / 2; return; }
            const rowCentres: number[] = incoming.map((connection: Link) => {
                const siblings: string[] = [];
                links.filter((sibling: Link) => sibling.sourceStepId === connection.sourceStepId).forEach((sibling: Link) => { if (siblings.indexOf(sibling.targetStepId) === -1) { siblings.push(sibling.targetStepId); } });
                const offset: number = siblings.indexOf(step.id) - (siblings.length - 1) / 2;
                return centreY[connection.sourceStepId] + offset * (Math.max(heightOf(step), heightOf(byId[connection.sourceStepId])) + VERTICAL_GAP);
            });
            wanted[step.id] = rowCentres.reduce((sum: number, rowY: number) => sum + rowY, 0) / rowCentres.length;
        });
        const ordered: PlacedStep[] = column.slice().sort((first: PlacedStep, second: PlacedStep) => wanted[first.id] - wanted[second.id]);
        const placed: number[] = [];
        ordered.forEach((step: PlacedStep, index: number) => {
            const least: number = index === 0 ? -Infinity : placed[index - 1] + (heightOf(ordered[index - 1]) + heightOf(step)) / 2 + VERTICAL_GAP;
            placed.push(Math.max(wanted[step.id], least));
        });
        const drift: number = ordered.reduce((sum: number, step: PlacedStep, index: number) => sum + wanted[step.id] - placed[index], 0) / ordered.length;
        ordered.forEach((step: PlacedStep, index: number) => { centreY[step.id] = placed[index] + drift; });
        column.forEach((step: PlacedStep) => { step.position = { x: x - widthOf(step) / 2, y: centreY[step.id] - heightOf(step) / 2 }; });
        previous = column;
    });
    const top: number = Math.min.apply(null, steps.map((step: PlacedStep) => step.position.y));
    if (top < 60) { steps.forEach((step: PlacedStep) => { step.position = { x: step.position.x, y: step.position.y + 60 - top }; }); }
    return workflow;
}

function copyOf(workflow: WorkflowDefinition): WorkflowDefinition {
    const copy: WorkflowDefinition = JSON.parse(JSON.stringify(workflow));
    // The data mapping workflow is laid out by hand around its sticky notes.
    return (copy.id === 'expressions') ? copy : spaceSteps(copy);
}

/** Forms */
export function formsWorkflow(): WorkflowDefinition {
    return copyOf(eventRegistration);
}

/** Manual trigger */
export function manualWorkflow(): WorkflowDefinition {
    return copyOf(manualQuote);
}

/** Delays and schedules */
export function scheduleWorkflow(): WorkflowDefinition {
    const start: string = new Date(Date.now() + 5000).toISOString();
    return copyOf(standupReminder(start));
}

/** Webhook trigger */
export function webhookWorkflow(): WorkflowDefinition {
    return copyOf(orderWebhook);
}


/** Toolbar and panels */
export const TOOLBAR_ITEMS: string[] = ['Layout', 'Run', 'ReadOnly', 'Export', 'Import'];
export const CANVAS_ITEMS: string[] = ['AddStep', 'AddStickyNote', 'Select', 'Pan', 'ZoomOut', 'ZoomIn', 'FitToPage', 'ResetZoom', 'Clear'];



/** Read only */
export function readOnlyWorkflow(): WorkflowDefinition {
    return copyOf(leaveRequest);
}

/** Toolbar and panels */
export function toolbarWorkflow(): WorkflowDefinition {
    return copyOf(ticketTriage);
}

/** Step types */
export function stepTypesWorkflow(): WorkflowDefinition {
    // Positions are authored in the JSON, so the layout helper is not applied.
    return JSON.parse(JSON.stringify(allStepTypes));
}

/** Data mapping */
export function dataMappingWorkflow(): WorkflowDefinition {
    // Step positions and the sticky note are authored in the JSON, so the layout helper is not applied.
    return JSON.parse(JSON.stringify(expressionsGuide));
}

/** API and branching */
export function apiBranchingWorkflow(): WorkflowDefinition {
    // Positions are authored in the JSON, so the layout helper is not applied.
    return JSON.parse(JSON.stringify(apiBranching));
}


/** Request handling */
export function requestShapingWorkflow(): WorkflowDefinition {
    // Positions are authored in the JSON, so the layout helper is not applied.
    return JSON.parse(JSON.stringify(requestShaping));
}




export function stepDefaultsWorkflow(): WorkflowDefinition {
    // Steps get 180 px wide from getStepDefaults, so lay them out with that width.
    return spaceSteps(JSON.parse(JSON.stringify(conditionRouting)), 180, 76);
}

/** Step template */
const stepTemplateSource: WorkflowDefinition =
{
    "schemaVersion": "1.0",
    "workflowSteps": [
        {
            "id": "Order",
            "stepType": "FormInputTrigger",
            "label": "New order",
            "props": {
                "formTitle": "Place an Order",
                "fields": [
                    {
                        "name": "email",
                        "label": "Email",
                        "type": "Email",
                        "required": true,
                        "defaultValue": "zoe.adams@gmail.com"
                    },
                    {
                        "name": "productId",
                        "label": "Product id",
                        "type": "Number",
                        "required": true,
                        "defaultValue": 1
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 110,
                "y": 314.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        },
        {
            "id": "CheckStock",
            "stepType": "ApiRequest",
            "label": "Check the stock",
            "props": {
                "method": "GET",
                "url": "https://dummyjson.com/products/{{$.nodes[\"Order\"].response.productId}}?select=title,stock"
            },
            "customProps": {},
            "position": {
                "x": 360,
                "y": 314.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        },
        {
            "id": "InStock",
            "stepType": "Condition",
            "label": "In stock?",
            "props": {
                "conditionLogic": "AND",
                "conditions": [
                    {
                        "field": "{{$.nodes[\"CheckStock\"].response.body.stock}}",
                        "valueType": "Number",
                        "operator": "GreaterThan",
                        "value": 0
                    }
                ]
            },
            "customProps": {},
            "position": {
                "x": 610,
                "y": 314.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        },
        {
            "id": "Ship",
            "stepType": "Notify",
            "label": "Confirm the shipment",
            "props": {
                "channel": "Email",
                "to": "{{$.nodes[\"Order\"].response.email}}",
                "subject": "Your order is on its way",
                "message": "{{$.nodes[\"CheckStock\"].response.body.title}} ships today."
            },
            "customProps": {},
            "position": {
                "x": 860,
                "y": 242.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        },
        {
            "id": "Shipped",
            "stepType": "End",
            "label": "Shipped",
            "props": {
                "endMessage": "Order shipped."
            },
            "customProps": {},
            "position": {
                "x": 1110,
                "y": 242.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        },
        {
            "id": "Backorder",
            "stepType": "Notify",
            "label": "Offer a backorder",
            "props": {
                "channel": "Email",
                "to": "{{$.nodes[\"Order\"].response.email}}",
                "subject": "Temporarily out of stock",
                "message": "We will ship as soon as it is back."
            },
            "customProps": {},
            "position": {
                "x": 860,
                "y": 382.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        },
        {
            "id": "Backordered",
            "stepType": "End",
            "label": "Backordered",
            "props": {
                "endMessage": "Order backordered."
            },
            "customProps": {},
            "position": {
                "x": 1110,
                "y": 382.513916015625
            },
            "size": {
                "width": 200,
                "height": 100
            }
        }
    ],
    "workflowConnections": [
        {
            "id": "c1",
            "sourceStepId": "Order",
            "targetStepId": "CheckStock",
            "targetPort": "input"
        },
        {
            "id": "c2",
            "sourceStepId": "CheckStock",
            "targetStepId": "InStock",
            "targetPort": "input"
        },
        {
            "id": "c3",
            "sourceStepId": "InStock",
            "targetStepId": "Ship",
            "sourcePort": "true",
            "targetPort": "input"
        },
        {
            "id": "c4",
            "sourceStepId": "InStock",
            "targetStepId": "Backorder",
            "sourcePort": "false",
            "targetPort": "input"
        },
        {
            "id": "c5",
            "sourceStepId": "Ship",
            "targetStepId": "Shipped",
            "targetPort": "input"
        },
        {
            "id": "c6",
            "sourceStepId": "Backorder",
            "targetStepId": "Backordered",
            "targetPort": "input"
        }
    ],
    "stickyNotes": [],
    "id": "order-fulfilment",
    "name": "Order fulfilment"
};

export function stepTemplateWorkflow(): WorkflowDefinition {
    // Steps are 200 x 100 for the Detail Card template; positions are authored in the JSON.
    return JSON.parse(JSON.stringify(stepTemplateSource));
}













/** Execution and events */
export const EVENT_REFERENCE: { name: string; when: string }[] = [
    { name: 'created', when: 'The designer has rendered.' },
    { name: 'workflowChanged', when: 'A step, connection or note was added, moved, changed or removed.' },
    { name: 'selectionChanged', when: 'The selected step, connection or note changed.' },
    { name: 'beforeItemRemove', when: 'Before something is deleted. Set cancel to keep it.' },
    { name: 'executionStarted', when: 'A run passed validation and started.' },
    { name: 'executionStepStarted', when: 'A step started running.' },
    { name: 'beforeRequestSend', when: 'Before an API, AI or AI Assist request is sent. Change, cancel or answer it.' },
    { name: 'customStepRequested', when: 'A Custom step needs the application to do its work.' },
    { name: 'notificationRequested', when: 'A Notify step needs the application to deliver a message.' },
    { name: 'executionStepCompleted', when: 'A step finished; args.response is its output.' },
    { name: 'executionStepFailed', when: 'A step failed; args.error says why.' },
    { name: 'executionCompleted', when: 'The run ended: completed, failed or stopped.' },
    { name: 'aiAssistCompleted', when: 'AI Assist applied a generated workflow.' },
    { name: 'aiAssistFailed', when: 'AI Assist could not generate a workflow.' }
];






export function eventsWorkflow(): WorkflowDefinition {
    return copyOf(productEvents);
}



export function hostEventWorkflow(): WorkflowDefinition {
    return copyOf(onboarding);
}

/** Save and load */
export function saveLoadWorkflow(): WorkflowDefinition {
    return copyOf(newsletterSignup);
}




/** Accessibility: keyboard commands supported by the designer. */
export interface Shortcut { id: string; keys: string[][]; action: string; group: string; }
export const KEYBOARD_SHORTCUTS: Shortcut[] = [
    { id: 'execute', keys: [['Ctrl', 'Enter']], action: 'Run or stop the workflow', group: 'Execution' },
    { id: 'undo', keys: [['Ctrl', 'Z']], action: 'Undo the last change', group: 'Editing' },
    { id: 'redo', keys: [['Ctrl', 'Y'], ['Ctrl', 'Shift', 'Z']], action: 'Redo the change', group: 'Editing' },
    { id: 'delete', keys: [['Delete']], action: 'Delete the selected item', group: 'Editing' },
    { id: 'note', keys: [['Shift', 'S']], action: 'Add a sticky note', group: 'Editing' },
    { id: 'next', keys: [['Alt', 'N']], action: 'Add a step after the selected step', group: 'Editing' },
    { id: 'lock', keys: [['Ctrl', 'L']], action: 'Lock or unlock editing', group: 'Editing' },
    { id: 'clear', keys: [['Ctrl', 'Backspace']], action: 'Clear the canvas (asks to confirm)', group: 'Editing' },
    { id: 'move', keys: [['Alt', 'Arrow keys']], action: 'Select the neighbouring step', group: 'Navigation' },
    { id: 'open', keys: [['Enter']], action: 'Open the selected step in Properties', group: 'Navigation' },
    { id: 'select', keys: [['S']], action: 'Switch to the Select tool', group: 'Navigation' },
    { id: 'pan', keys: [['P']], action: 'Switch to the Pan tool', group: 'Navigation' },
    { id: 'zoomin', keys: [['Ctrl', '+']], action: 'Zoom in', group: 'View' },
    { id: 'zoomout', keys: [['Ctrl', '-']], action: 'Zoom out', group: 'View' },
    { id: 'reset', keys: [['Ctrl', '0']], action: 'Reset the zoom', group: 'View' },
    { id: 'fit', keys: [['Ctrl', '1']], action: 'Fit the workflow to the page', group: 'View' },
    { id: 'arrange', keys: [['Shift', 'A']], action: 'Arrange the steps automatically', group: 'View' },
    { id: 'export', keys: [['Ctrl', 'S']], action: 'Export the workflow as JSON', group: 'File' },
    { id: 'import', keys: [['Ctrl', 'O']], action: 'Import a workflow', group: 'File' }
];


export function localizationWorkflow(): WorkflowDefinition {
    return copyOf(planWelcome);
}

export function accessibilityWorkflow(): WorkflowDefinition {
    return copyOf(expenseReport);
}

