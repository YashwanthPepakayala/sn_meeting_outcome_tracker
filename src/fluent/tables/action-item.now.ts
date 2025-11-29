import '@servicenow/sdk/global'
import { Table, StringColumn, DateColumn, ReferenceColumn, IntegerColumn } from '@servicenow/sdk/core'

export const x_1472516_meet_tra_action_item = Table({
    name: 'x_1472516_meet_tra_action_item',
    label: 'Action Item',
    schema: {
        meeting: ReferenceColumn({ 
            label: 'Meeting',
            referenceTable: 'x_1472516_meet_tra_meeting',
            mandatory: true 
        }),
        title: StringColumn({ 
            label: 'Action Item Title', 
            maxLength: 200,
            mandatory: true 
        }),
        description: StringColumn({ 
            label: 'Description', 
            maxLength: 2000 
        }),
        assigned_to: ReferenceColumn({ 
            label: 'Assigned To',
            referenceTable: 'sys_user',
            mandatory: true 
        }),
        due_date: DateColumn({ 
            label: 'Due Date',
            mandatory: true 
        }),
        priority: StringColumn({
            label: 'Priority',
            choices: {
                low: { label: 'Low', sequence: 0 },
                medium: { label: 'Medium', sequence: 1 },
                high: { label: 'High', sequence: 2 },
                urgent: { label: 'Urgent', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'medium'
        }),
        status: StringColumn({
            label: 'Status',
            choices: {
                not_started: { label: 'Not Started', sequence: 0 },
                in_progress: { label: 'In Progress', sequence: 1 },
                completed: { label: 'Completed', sequence: 2 },
                blocked: { label: 'Blocked', sequence: 3 },
                cancelled: { label: 'Cancelled', sequence: 4 }
            },
            dropdown: 'dropdown_with_none',
            default: 'not_started'
        }),
        progress_percentage: IntegerColumn({ 
            label: 'Progress %',
            default: '0',
            min: 0,
            max: 100
        }),
        estimated_hours: IntegerColumn({ 
            label: 'Estimated Hours' 
        }),
        actual_hours: IntegerColumn({ 
            label: 'Actual Hours' 
        }),
        category: StringColumn({
            label: 'Category',
            choices: {
                task: { label: 'Task', sequence: 0 },
                research: { label: 'Research', sequence: 1 },
                documentation: { label: 'Documentation', sequence: 2 },
                meeting: { label: 'Follow-up Meeting', sequence: 3 },
                approval: { label: 'Approval Required', sequence: 4 },
                communication: { label: 'Communication', sequence: 5 }
            },
            dropdown: 'dropdown_with_none'
        }),
        deliverable: StringColumn({ 
            label: 'Expected Deliverable', 
            maxLength: 500 
        }),
        dependencies: StringColumn({ 
            label: 'Dependencies', 
            maxLength: 1000 
        }),
        notes: StringColumn({ 
            label: 'Notes', 
            maxLength: 2000 
        })
    },
    display: 'title',
    extensible: false,
    accessible_from: 'public',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete']
})