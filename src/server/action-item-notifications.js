import { gs, GlideRecord } from '@servicenow/glide'

export function sendActionItemNotification(current, previous) {
    try {
        // Get assignee details
        const assignee = current.getValue('assigned_to')
        if (!assignee) {
            return
        }

        // Get meeting details
        const meetingGr = new GlideRecord('x_1472516_meet_tra_meeting')
        if (meetingGr.get(current.getValue('meeting'))) {
            // Send notification to assigned user
            const notification = new GlideRecord('sysevent_email_action')
            notification.initialize()
            notification.setValue('event', 'action_item_assigned')
            notification.setValue('recipient', assignee)
            notification.setValue('subject', `New Action Item Assigned: ${current.getValue('title')}`)
            
            const body = `Hello,

You have been assigned a new action item from the meeting: ${meetingGr.getValue('title')}

Action Item: ${current.getValue('title')}
Description: ${current.getValue('description')}
Due Date: ${current.getDisplayValue('due_date')}
Priority: ${current.getDisplayValue('priority')}

Please log into the system to view and update this action item.

Best regards,
Meeting Tracker System`

            notification.setValue('message_html', body.replace(/\n/g, '<br>'))
            notification.insert()

            gs.addInfoMessage(`Notification sent to ${current.getDisplayValue('assigned_to')} for action item: ${current.getValue('title')}`)
        }
    } catch (error) {
        gs.error(`Error sending action item notification: ${error.message}`)
    }
}