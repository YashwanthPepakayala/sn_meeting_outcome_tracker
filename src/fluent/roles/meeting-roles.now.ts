import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

export const meeting_user = Role({
    name: 'x_1472516_meet_tra.meeting_user',
    description: 'Basic user role for viewing and participating in meetings'
})

export const meeting_organizer = Role({
    name: 'x_1472516_meet_tra.meeting_organizer',
    description: 'Role for creating and managing meetings, decisions, and action items',
    contains_roles: [meeting_user]
})

export const meeting_admin = Role({
    name: 'x_1472516_meet_tra.meeting_admin',
    description: 'Administrative role for the Meeting Tracker application',
    contains_roles: [meeting_organizer, meeting_user],
    scoped_admin: true
})