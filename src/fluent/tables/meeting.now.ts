import '@servicenow/sdk/global'
import { Table, StringColumn, DateTimeColumn, ReferenceColumn, BooleanColumn, IntegerColumn } from '@servicenow/sdk/core'

export const x_1472516_meet_tra_meeting = Table({
    name: 'x_1472516_meet_tra_meeting',
    label: 'Meeting',
    schema: {
        title: StringColumn({ 
            label: 'Meeting Title', 
            maxLength: 200,
            mandatory: true 
        }),
        description: StringColumn({ 
            label: 'Description', 
            maxLength: 1000 
        }),
        meeting_date: DateTimeColumn({ 
            label: 'Meeting Date/Time',
            mandatory: true 
        }),
        location: StringColumn({ 
            label: 'Location', 
            maxLength: 100 
        }),
        meeting_type: StringColumn({
            label: 'Meeting Type',
            choices: {
                planning: { label: 'Planning', sequence: 0 },
                review: { label: 'Review', sequence: 1 },
                standup: { label: 'Daily Standup', sequence: 2 },
                retrospective: { label: 'Retrospective', sequence: 3 },
                other: { label: 'Other', sequence: 4 }
            },
            dropdown: 'dropdown_with_none'
        }),
        organizer: ReferenceColumn({ 
            label: 'Organizer',
            referenceTable: 'sys_user',
            mandatory: true 
        }),
        attendees: StringColumn({ 
            label: 'Attendees', 
            maxLength: 1000 
        }),
        status: StringColumn({
            label: 'Status',
            choices: {
                planned: { label: 'Planned', sequence: 0 },
                in_progress: { label: 'In Progress', sequence: 1 },
                completed: { label: 'Completed', sequence: 2 },
                cancelled: { label: 'Cancelled', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'planned'
        }),
        meeting_notes: StringColumn({ 
            label: 'Meeting Notes', 
            maxLength: 4000 
        }),
        recording_url: StringColumn({ 
            label: 'Recording URL', 
            maxLength: 500 
        }),
        duration_minutes: IntegerColumn({ 
            label: 'Duration (Minutes)' 
        }),
        is_recurring: BooleanColumn({ 
            label: 'Recurring Meeting' 
        })
    },
    display: 'title',
    extensible: false,
    accessible_from: 'public',
    allow_web_service_access: true,
    actions: ['create', 'read', 'update', 'delete']
})