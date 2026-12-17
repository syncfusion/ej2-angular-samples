// Demo data for the Primitives samples.

export function supportTrace(): any[] {
    return [
        { id: 'run', name: 'Support agent', kind: 'Agent', agentName: 'Support', startTime: 0, endTime: 9200, status: 'Completed' },
        { id: 'plan', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', provider: 'openai', startTime: 40, endTime: 1100,
            inputTokens: 812, outputTokens: 164, cost: 0.0042, input: { messages: [{ role: 'user', content: 'Where is order 1042?' }] },
            output: { content: 'I will look the order up.' } },
        { id: 'docs', parentId: 'run', name: 'search_help_center', kind: 'Retrieval', startTime: 1150, endTime: 1900,
            input: { query: 'order status', topK: 3 }, output: { hits: 3 }, attributes: { index: 'help-center' } },
        { id: 'lookup', parentId: 'run', name: 'lookup_order', kind: 'Tool', startTime: 1950, endTime: 3100,
            input: { orderId: 1042, apiKey: 'sk-demo-1234567890abcdef' }, output: { status: 'delayed', carrier: 'DHL' } },
        { id: 'approve', parentId: 'run', name: 'Approve refund', kind: 'Approval', startTime: 3200, endTime: 6200, approval: 'Approved',
            approvedBy: 'Dana Ortiz' },
        { id: 'handoff', parentId: 'run', name: 'Hand off to billing', kind: 'Handoff', agentName: 'Support', targetAgentName: 'Billing',
            startTime: 6250, endTime: 6350 },
        { id: 'billing', parentId: 'run', name: 'Billing agent', kind: 'Agent', agentName: 'Billing', startTime: 6400, endTime: 9100 },
        { id: 'reply', parentId: 'billing', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o-mini', provider: 'openai', startTime: 6450,
            endTime: 9000, inputTokens: 1200, outputTokens: 310, cost: 0.0031, output: { content: 'Your refund has been issued.' } }
    ];
}

export function failedTrace(): any[] {
    return [
        { id: 'run', name: 'Order agent', kind: 'Agent', startTime: 0, endTime: 7000, status: 'Failed' },
        { id: 'm1', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', startTime: 20, endTime: 900,
            inputTokens: 400, outputTokens: 60, cost: 0.002 },
        { id: 'sub', parentId: 'run', name: 'Fulfilment', kind: 'Agent', startTime: 950, endTime: 6900, status: 'Failed' },
        { id: 't1', parentId: 'sub', name: 'ship_order', kind: 'Tool', startTime: 1000, endTime: 3000, status: 'Failed',
            errorText: 'Timeout after 30s\nconnect ETIMEDOUT carrier.example', input: { orderId: 77 } },
        { id: 't2', parentId: 'sub', name: 'ship_order (retry)', kind: 'Tool', startTime: 3100, endTime: 6800, status: 'Failed',
            errorText: 'Carrier returned 503', input: { orderId: 77 } }
    ];
}

export const citationSources: any[] = [
    {
        id: 'handbook', index: 1, title: 'Employee handbook', siteName: 'Contoso HR',
        url: 'https://docs.contoso.com/hr/handbook.pdf', page: 14, section: 'Returns',
        quote: 'Store credit is issued for opened items.', score: 0.92, publishedAt: '2026-03-01'
    },
    {
        id: 'faq', index: 2, title: 'Returns policy FAQ', siteName: 'Contoso Support',
        url: 'https://support.contoso.com/returns-faq', section: 'Section 3 · Refunds',
        quote: 'Opened items are refunded as store credit.', score: 0.81
    },
    {
        id: 'receipt', index: 3, title: 'Receipt guide', siteName: 'Contoso Finance',
        url: 'https://finance.contoso.com/receipts', page: 2, section: 'Proof of purchase',
        quote: 'Keep the receipt for 30 days.'
    }
];

export const USERS: any = {
    avery: { id: 'avery', name: 'Avery Stone' },
    ben: { id: 'ben', name: 'Ben Ortiz' },
    casey: { id: 'casey', name: 'Casey Lin' },
    dana: { id: 'dana', name: 'Dana Rao' }
};

const SIGNED_IN: any[] = [
    { id: 'casey', label: 'Author (Casey Lin)', permissions: { create: true, edit: true, submit: true, review: false, publish: false, rollback: false, deprecate: false, 'delete': false, transferOwnership: false, configure: false } },
    { id: 'ben', label: 'Reviewer (Ben Ortiz)', permissions: { create: false, edit: false, submit: false, review: true, publish: false, rollback: false, deprecate: false, 'delete': false, transferOwnership: false, configure: false } },
    { id: 'avery', label: 'Owner (Avery Stone)', permissions: { create: true, edit: true, submit: true, review: true, publish: true, rollback: true, deprecate: true, 'delete': true, transferOwnership: true, configure: true } }
];

export const MODELS: any[] = [
    { id: 'contoso-small-1', name: 'Contoso Small 1' }, { id: 'contoso-large-2', name: 'Contoso Large 2' }, { id: 'contoso-large-3', name: 'Contoso Large 3' }
];

function ago(minutes: number): number {
    return Date.now() - minutes * 60000;
}

function make(id: string, name: string, description: string, status: string, tags: string[], owner: any, texts: string[], extra?: any): any {
    let versions: any[] = texts.map((text: string, i: number) => {
        return {
            version: String(i + 1), text: text, author: USERS.casey, createdAt: ago((texts.length - i) * 600), note: i === 0 ? 'First draft' : 'Edit ' + (i + 1),
            status: i === texts.length - 1 ? status : 'Published',
            variables: [{ name: 'customer', label: 'Customer name', required: true, description: 'Who we are writing to' },
                { name: 'tone', label: 'Tone', type: 'Select', options: ['Neutral', 'Warm', 'Formal'], defaultValue: 'Neutral' }]
        };
    });
    let base: any = {
        id: id, name: name, description: description, tags: tags, owner: owner, coOwners: [], status: status, latestVersion: String(texts.length), versions: versions,
        environments: [
            { environment: 'Development', version: String(texts.length), modelId: 'contoso-large-3', temperature: 0.5, maxTokens: 800, variableDefaults: { tone: 'Warm' } },
            { environment: 'Staging', version: String(Math.max(1, texts.length - 1)), modelId: 'contoso-large-3', temperature: 0.5, maxTokens: 800 },
            { environment: 'Production', version: '1', modelId: 'contoso-large-2', temperature: 0.3, maxTokens: 800, settings: { apiKey: 'sk-demo-123', region: 'eu-west' } }
        ],
        deployments: [{ environment: 'Production', action: 'Publish', version: '1', fromVersion: '', by: USERS.avery, at: ago(1800), reason: '' }],
        reviews: [], submittedBy: null, submittedAt: null, updatedAt: ago(30)
    };
    Object.keys(extra || {}).forEach((key: string) => {
        base[key] = extra[key];
    });
    return base;
}

export function createData(): any[] {
    let v = function (a: string): string[] {
        return ['Hello {{customer}}, ' + a, 'Hello {{customer}} ({{tone}}): ' + a + ' We will follow up shortly.', 'Dear {{customer}}, in a {{tone}} tone: ' + a + ' We will follow up within one business day.'];
    };
    return [
        make('p1', 'Summarize a support ticket', 'Condense a long ticket into three bullet points.', 'InReview', ['support'], USERS.avery, v('here is a summary of your ticket.'),
            { submittedBy: USERS.avery, submittedAt: ago(20) }),
        make('p2', 'Refund policy reply', 'Explain the refund window and how to start a refund.', 'InReview', ['support', 'finance'], USERS.avery, v('our refund window is 30 days.'),
            { submittedBy: USERS.casey, submittedAt: ago(45) }),
        make('p3', 'Escalation note', 'Hand a case to the next support tier.', 'Rejected', ['support'], USERS.casey, v('this case needs a specialist.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Reject', comment: 'Add the case number.', at: ago(120) }] }),
        make('p4', 'Meeting recap', 'Turn meeting notes into decisions and actions.', 'Approved', ['sales'], USERS.avery, v('here is the recap.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Approve', comment: 'Wording approved.', at: ago(90) }] }),
        make('p5', 'Welcome email', 'The first email a new customer receives.', 'Published', ['sales', 'marketing'], USERS.avery, v('welcome aboard.'), { coOwners: [USERS.dana] }),
        make('p6', 'Churn save offer', 'Offer a discount to a customer who wants to cancel.', 'Rejected', ['sales'], USERS.casey, v('we would like to keep you.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Reject', comment: 'Discount is not allowed.', at: ago(200) }] }),
        make('p7', 'Support greeting', 'The standard greeting for support replies.', 'Published', ['support'], USERS.avery, v('thanks for contacting us.')),
        make('p8', 'Tone rewriter', 'Rewrite a draft in a warmer tone.', 'Approved', ['marketing'], USERS.dana, v('here is the rewrite.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Approve', comment: 'Tone approved.', at: ago(60) }] })
    ];
}

// In-memory store. The control never changes data: it raises `promptAction`, and this store applies the change and hands
// the new data back through `prompts`.
export class PromptStore {
    public prompts: any[] = createData();
    public user: any = USERS.avery;

    constructor(private library: any) {}

    public push(): void {
        this.library.prompts = JSON.parse(JSON.stringify(this.prompts));
        this.library.dataBind();
    }

    public signIn(id: string): void {
        const entry: any = SIGNED_IN.filter((s: any) => s.id === id)[0];
        this.user = USERS[id];
        this.library.currentUser = this.user;
        this.library.permissions = entry.permissions;
        this.library.dataBind();
    }

    public find(id: string): any {
        return this.prompts.filter((p: any) => p.id === id)[0];
    }

    private pin(prompt: any, environment: string, version: string): void {
        const entry: any = prompt.environments.filter((c: any) => c.environment === environment)[0];
        if (entry) {
            entry.version = version;
        } else {
            prompt.environments.push({ environment: environment, version: version });
        }
    }

    private config(prompt: any, args: any): void {
        const entry: any = prompt.environments.filter((c: any) => c.environment === args.environment)[0];
        if (entry) {
            entry.modelId = args.config.modelId;
            entry.temperature = args.config.temperature;
            entry.maxTokens = args.config.maxTokens;
            entry.variableDefaults = args.config.variableDefaults;
        }
    }

    // Applies one action raised by the control.
    public apply(args: any): void {
        let prompt = this.find(args.promptId);
        let now = Date.now();
        let latest = prompt ? prompt.versions[prompt.versions.length - 1] : null;
        switch (args.action) {
        case 'Create':
            this.prompts.unshift(make('n' + now, 'New prompt', 'Describe what this prompt does.', 'Draft', [], this.user, ['Write {{topic}} here.'], { environments: [], deployments: [] }));
            break;
        case 'Duplicate':
            this.prompts.unshift(make('d' + now, prompt.name + ' (copy)', prompt.description, 'Draft', prompt.tags.slice(), this.user, prompt.versions.map((x: any) => x.text), { environments: [], deployments: [] }));
            break;
        case 'Save':
            prompt.versions.push({ version: String(prompt.versions.length + 1), text: args.text, variables: args.variables, author: this.user, createdAt: now, note: args.note, status: 'Draft' });
            prompt.latestVersion = String(prompt.versions.length);
            prompt.status = 'Draft';
            break;
        case 'SubmitForReview':
            prompt.status = 'InReview';
            latest.status = 'InReview';
            prompt.submittedBy = this.user;
            prompt.submittedAt = now;
            break;
        case 'Withdraw':
            prompt.status = 'Draft';
            latest.status = 'Draft';
            break;
        case 'Approve':
        case 'RequestChanges':
        case 'Reject':
            prompt.reviews.push({ version: latest.version, reviewer: this.user, decision: args.action, comment: args.reason, at: now });
            prompt.status = args.action === 'Approve' ? 'Approved' : (args.action === 'Reject' ? 'Rejected' : 'ChangesRequested');
            latest.status = prompt.status;
            break;
        case 'Publish':
            this.pin(prompt, args.environment, args.version);
            prompt.deployments.push({ environment: args.environment, action: 'Publish', version: args.version, fromVersion: args.fromVersion, by: this.user, at: now, reason: '' });
            if (prompt.status !== 'Draft') {
                prompt.status = 'Published';
                latest.status = 'Published';
            }
            break;
        case 'Rollback':
            this.pin(prompt, args.environment, args.version);
            prompt.deployments.push({ environment: args.environment, action: 'Rollback', version: args.version, fromVersion: args.fromVersion, by: this.user, at: now, reason: args.reason });
            break;
        case 'Deprecate':
            prompt.status = 'Deprecated';
            break;
        case 'Delete':
            this.prompts = this.prompts.filter((p: any) => p.id !== prompt.id);
            break;
        case 'TransferOwnership':
        case 'UpdateCoOwners':
            if (args.action === 'TransferOwnership') {
                prompt.owner = USERS[args.ownerId];
            }
            prompt.coOwners = args.coOwnerIds.map((id: string) => USERS[id]).filter((u: any) => !!u);
            break;
        case 'UpdateConfig':
            this.config(prompt, args);
            break;
        default:
            break;
        }
        if (prompt) {
            prompt.updatedAt = now;
        }
        this.push();
    }
}
