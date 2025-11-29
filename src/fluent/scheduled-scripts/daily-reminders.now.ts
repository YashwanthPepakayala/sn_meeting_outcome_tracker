import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['daily_reminder_check'],
    table: 'sysauto_script',
    data: {
        name: 'Daily Action Item Reminder Check',
        active: true,
        run_type: 'daily',
        run_time: '09:00:00',
        script: Now.include('../../server/reminder-system.js'),
        condition: 'true',
        description: 'Sends daily reminders for action items approaching due dates'
    }
})