import '@servicenow/sdk/global'
import { Table, StringColumn, DateTimeColumn, ReferenceColumn, BooleanColumn } from '@servicenow/sdk/core'

export const x_1472516_meet_tra_decision = Table({
    name: 'x_1472516_meet_tra_decision',
    label: 'Meeting Decision',
    schema: {
        meeting: ReferenceColumn({ 
            label: 'Meeting',
            referenceTable: 'x_1472516_meet_tra_meeting',
            mandatory: true 
        }),
        decision_title: StringColumn({ 
            label: 'Decision Title', 
            maxLength: 200,
            mandatory: true 
        }),
        decision_description: StringColumn({ 
            label: 'Decision Description', 
            maxLength: 2000 
        }),
        decision_maker: ReferenceColumn({ 
            label: 'Decision Maker',
            referenceTable: 'sys_user',
            mandatory: true 
        }),
        decision_date: DateTimeColumn({ 
            label: 'Decision Date',
            mandatory: true 
        }),
        rationale: StringColumn({ 
            label: 'Rationale', 
            maxLength: 2000 
        }),
        impact: StringColumn({
            label: 'Impact Level',
            choices: {
                low: { label: 'Low', sequence: 0 },
                medium: { label: 'Medium', sequence: 1 },
                high: { label: 'High', sequence: 2 },
                critical: { label: 'Critical', sequence: 3 }
            },
            dropdown: 'dropdown_with_none'
        }),
        stakeholders_affected: StringColumn({ 
            label: 'Stakeholders Affected', 
            maxLength: 1000 
        }),
        is_reversible: BooleanColumn({ 
            label: 'Reversible Decision',
            default: 'true' 
        }),
        follow_up_required: BooleanColumn({ 
            label: 'Follow-up Required' 
        }),
        status: StringColumn({
            label: 'Status',
            choices: {
                proposed: { label: 'Proposed', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                implemented: { label: 'Implemented', sequence: 2 },
                rejected: { label: 'Rejected', sequence: 3 },
                on_hold: { label: 'On Hold', sequence: 4 }
            },
            dropdown: 'dropdown_with_none',
            default: 'proposed'
        })
    },
    display: 'decision_title',
    extensible: false,
    accessible_from: 'public',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete']
})