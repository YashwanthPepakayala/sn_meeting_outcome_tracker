import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'

export function sendDueDateReminders() {
    try {
        const today = new GlideDateTime()
        const tomorrow = new GlideDateTime()
        tomorrow.addDaysLocalTime(1)
        
        const nextWeek = new GlideDateTime()
        nextWeek.addDaysLocalTime(7)

        // Check for action items due today
        checkAndSendReminders(today.getDisplayValue().split(' ')[0], 'due today', 'urgent')
        
        // Check for action items due tomorrow
        checkAndSendReminders(tomorrow.getDisplayValue().split(' ')[0], 'due tomorrow', 'high')
        
        // Check for action items due in one week
        checkAndSendReminders(nextWeek.getDisplayValue().split(' ')[0], 'due in one week', 'medium')

        gs.info('Daily reminder check completed successfully')
    } catch (error) {
        gs.error(`Error in daily reminder check: ${error.message}`)
    }
}

function checkAndSendReminders(dueDate, timeframe, urgency) {
    const actionItems = new GlideRecord('x_1472516_meet_tra_action_item')
    actionItems.addQuery('due_date', dueDate)
    actionItems.addQuery('status', 'NOT IN', 'completed,cancelled')
    actionItems.query()

    while (actionItems.next()) {
        sendReminderEmail(actionItems, timeframe, urgency)
    }
}

function sendReminderEmail(actionItem, timeframe, urgency) {
    try {
        const assignee = actionItem.getValue('assigned_to')
        if (!assignee) return

        // Get meeting details
        const meetingGr = new GlideRecord('x_1472516_meet_tra_meeting')
        if (!meetingGr.get(actionItem.getValue('meeting'))) return

        const notification = new GlideRecord('sysevent_email_action')
        notification.initialize()
        notification.setValue('event', 'action_item_reminder')
        notification.setValue('recipient', assignee)
        notification.setValue('subject', `Reminder: Action Item ${timeframe} - ${actionItem.getValue('title')}`)
        
        const body = `Hello ${actionItem.getDisplayValue('assigned_to')},

This is a reminder that your action item is ${timeframe}.

Meeting: ${meetingGr.getValue('title')}
Action Item: ${actionItem.getValue('title')}
Description: ${actionItem.getValue('description')}
Due Date: ${actionItem.getDisplayValue('due_date')}
Priority: ${actionItem.getDisplayValue('priority')}
Current Status: ${actionItem.getDisplayValue('status')}
Progress: ${actionItem.getValue('progress_percentage')}%

${urgency === 'urgent' ? 'THIS ITEM IS DUE TODAY - Please complete as soon as possible!' : ''}
${urgency === 'high' ? 'This item is due tomorrow - Please prioritize completion.' : ''}

Please log into the system to update the progress or mark as completed.

Best regards,
Meeting Tracker System`

        notification.setValue('message_html', body.replace(/\n/g, '<br>'))
        notification.insert()

        gs.info(`Reminder sent to ${actionItem.getDisplayValue('assigned_to')} for action item: ${actionItem.getValue('title')}`)
    } catch (error) {
        gs.error(`Error sending reminder email: ${error.message}`)
    }
}